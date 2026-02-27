// app/api/auth/register/route.ts

import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { RegisterSchema } from "./schema";
import { prisma } from "@/lib/prisma";
import { generateUUIDBinary, binaryToUUIDString } from "@/lib/uuid";

export async function POST(req: NextRequest) {
    // 1️⃣ Parse body
    let body;
    try {
        body = await req.json();
        if (!body || Object.keys(body).length === 0) {
            return NextResponse.json(
                { status: "fail", message: "Body cannot be empty." },
                { status: 400 },
            );
        }
    } catch {
        return NextResponse.json(
            { status: "fail", message: "Invalid JSON body." },
            { status: 400 },
        );
    }

    // 2️⃣ Validate
    const validation = RegisterSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(
            {
                status: "fail",
                message: "Invalid form data.",
                errors: validation.error.issues,
            },
            { status: 400 },
        );
    }

    const { email, password } = validation.data;

    try {
        // 3️⃣ Check email
        const existingUser = await prisma.users.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json(
                { status: "fail", message: "Email already exists." },
                { status: 409 },
            );
        }

        // 4️⃣ Hash password
        const hashedPassword = await bcrypt.hash(
            password,
            parseInt(process.env.BCRYPT_SALT || "12"),
        );

        // 5️⃣ Transaction
        const newUser = await prisma.$transaction(async (tx) => {
            const userId = generateUUIDBinary();

            // Try to find default role
            let defaultRole = await tx.roles.findUnique({
                where: { name: "user" },
            });

            // If not found → create it
            if (!defaultRole) {
                defaultRole = await tx.roles.create({
                    data: {
                        id: generateUUIDBinary(),
                        name: "user",
                        description: "Default system user role",
                    },
                });
            }

            // Create user
            const user = await tx.users.create({
                data: {
                    id: userId,
                    email,
                    username: null,
                    role_id: defaultRole.id,
                },
            });

            // Create account
            await tx.accounts.create({
                data: {
                    id: generateUUIDBinary(),
                    user_id: userId,
                    provider: "credentials",
                    account_type: "credentials",
                    provider_account_id: email,
                    password_hash: hashedPassword,
                },
            });

            // Attach role (camelCase delegate!)
            await tx.user_roles.create({
                data: {
                    id: generateUUIDBinary(),
                    user_id: userId,
                    role_id: defaultRole.id, // already binary
                },
            });

            return user;
        });

        // 6️⃣ Return SAFE response (convert binary → string)
        return NextResponse.json(
            {
                status: "success",
                data: {
                    id: binaryToUUIDString(newUser.id),
                    email: newUser.email,
                },
            },
            { status: 201 },
        );
    } catch (error) {
        console.error("REGISTER ERROR:", error);

        return NextResponse.json(
            { status: "fail", message: "Registration failed." },
            { status: 500 },
        );
    }
}

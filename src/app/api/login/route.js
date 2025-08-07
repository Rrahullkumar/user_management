import { NextResponse } from "next/server";
import pool from "../../utils/postgres";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    // Step 1: Get email and password from request
    const { email, password } = await req.json();

    // Step 2: Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Step 3: Read from DB
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    const user = result.rows[0];

    // Step 4: Check if user exists
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Step 5: Match password
    if (user.password !== password) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    const { password: _, ...userWithoutPassword } = user; 
    //  Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name }, // payload
      process.env.JWT_SECRET,            // secret key
      { expiresIn: "7d" }                // options
    );

    //  Set token as HTTP-only cookie
    const response = NextResponse.json(
      { message: "Login successful",
        user:userWithoutPassword,
        token,
       },
      { status: 200 }
    );

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,      // secure from JS access
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;

    // Step 6: Success — remove password from response

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

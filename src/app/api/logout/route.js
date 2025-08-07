
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const cookieStore = cookies();
    cookieStore.set("token", "", { httpOnly: true, path: "/", maxAge: 0 });
    return NextResponse.json({ message: "Logged out successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Logout failed", details: error.message }, { status: 500 });
  }
}

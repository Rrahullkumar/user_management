
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

// In the app directory, the request object contains cookies
export async function GET(request) {
  try {
    const token = request.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // Fetch user info if needed from database, example:
    // const user = await getUserFromDb(payload.id);
    // For demo, just return payload:
    return NextResponse.json({ user: { id: payload.id, email: payload.email, name: payload.name || payload.email } });
  } catch (err) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

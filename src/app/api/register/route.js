import pool from "../../utils/postgres";
import path from "path";
import { writeFile } from 'fs/promises';

export async function POST(req) {
  try {
    const formData = await req.formData();

    const first_name = formData.get('first_name');
    const last_name = formData.get('last_name');
    const email = formData.get('email');
    const password = formData.get('password');
    const file = formData.get('profile_picture');

    let filePath = null;

    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileName = `${Date.now()}_${file.name}`;
      filePath = `/uploads/${fileName}`;
      const fullPath = path.join(process.cwd(), 'public', 'uploads', fileName);
      await writeFile(fullPath, buffer);
    }

    const result = await pool.query(
      'INSERT INTO users (first_name, last_name, email, password, profile_picture) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [first_name, last_name, email, password, filePath]
    );

    return new Response(JSON.stringify(result.rows[0]), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return new Response(JSON.stringify({ error: 'Email already exists' }), {
        status: 400,
      });
    }
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
    });
  }
}
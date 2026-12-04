import { connection } from "next/server";
import Shell from "../components/Shell";
import Schedule from "../components/schedule/Schedule";

const API_URL = process.env.API_URL || "http://127.0.0.1:4000";

export default async function Home() {
  // Данные берём на каждый запрос, а не во время сборки
  await connection();
  const response = await fetch(`${API_URL}/api/schedule`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Бэкенд ответил ${response.status}`);
  const data = await response.json();

  return (
    <Shell>
      <Schedule {...data} />
    </Shell>
  );
}

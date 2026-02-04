import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getLogs, addLog } from "@/lib/store";
import { mockPlant } from "@/lib/mock";
import { sortLogsByDateDesc } from "@/lib/mock";
import type { Symptom, Sunlight } from "@/types/plant";

// 입력 스키마 정의
const createLogSchema = z.object({
  logDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "날짜 형식이 올바르지 않습니다."),
  watered: z.boolean(),
  sunlight: z.enum(["low", "medium", "high"]),
  symptoms: z.array(z.enum(["drooping", "yellowing", "dry_soil", "mold", "pests", "other"])),
  note: z.string().max(1000, "노트는 1000자 이하여야 합니다."),
});

export async function GET() {
  try {
    const logs = getLogs();
    const sortedLogs = sortLogsByDateDesc(logs);
    return NextResponse.json(sortedLogs);
  } catch (error) {
    return NextResponse.json(
      { error: "로그를 가져오는 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Zod로 유효성 검증
    const validatedData = createLogSchema.parse(body);

    // 로그 추가
    const newLog = addLog({
      plantId: mockPlant.id,
      logDate: validatedData.logDate,
      watered: validatedData.watered,
      sunlight: validatedData.sunlight,
      symptoms: validatedData.symptoms,
      note: validatedData.note,
    });

    return NextResponse.json(newLog, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "입력 데이터가 올바르지 않습니다.", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "로그를 저장하는 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

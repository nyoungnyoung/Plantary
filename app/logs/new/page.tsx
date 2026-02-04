"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SUNLIGHT_LABEL, SYMPTOM_LABEL } from "@/types/plant";
import type { Sunlight, Symptom } from "@/types/plant";

// Zod 스키마
const logFormSchema = z.object({
  logDate: z.string().min(1, "날짜를 선택해주세요."),
  watered: z.boolean(),
  sunlight: z.enum(["low", "medium", "high"]),
  symptoms: z.array(z.enum(["drooping", "yellowing", "dry_soil", "mold", "pests", "other"])),
  note: z.string().max(1000, "노트는 1000자 이하여야 합니다.").optional(),
});

type LogFormData = z.infer<typeof logFormSchema>;

// 오늘 날짜를 YYYY-MM-DD 형식으로 반환
function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const allSymptoms: Symptom[] = ["drooping", "yellowing", "dry_soil", "mold", "pests", "other"];
const sunlightOptions: Sunlight[] = ["low", "medium", "high"];

export default function NewLogPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<LogFormData>({
    resolver: zodResolver(logFormSchema),
    defaultValues: {
      logDate: getTodayDate(),
      watered: false,
      sunlight: "medium",
      symptoms: [],
      note: "",
    },
  });

  const watchedSymptoms = watch("symptoms") || [];

  const onSubmit = async (data: LogFormData) => {
    try {
      const response = await fetch("/api/logs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          logDate: data.logDate,
          watered: data.watered,
          sunlight: data.sunlight,
          symptoms: data.symptoms,
          note: data.note || "",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "로그 저장에 실패했습니다.");
      }

      // 성공 시 로그 목록 페이지로 이동 (전체 새로고침으로 최신 데이터 반영)
      window.location.href = "/logs";
    } catch (error) {
      alert(error instanceof Error ? error.message : "로그 저장에 실패했습니다.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">로그 작성</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* 날짜 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <label htmlFor="logDate" className="block text-sm font-medium text-gray-700 mb-2">
            날짜 <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            id="logDate"
            {...register("logDate")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          {errors.logDate && (
            <p className="mt-1 text-sm text-red-600">{errors.logDate.message}</p>
          )}
        </div>

        {/* 물 준 여부 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              {...register("watered")}
              className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
            <span className="text-sm font-medium text-gray-700">물을 줬어요</span>
          </label>
        </div>

        {/* 햇빛 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <label htmlFor="sunlight" className="block text-sm font-medium text-gray-700 mb-2">
            햇빛 양 <span className="text-red-500">*</span>
          </label>
          <select
            id="sunlight"
            {...register("sunlight")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {sunlightOptions.map((option) => (
              <option key={option} value={option}>
                {SUNLIGHT_LABEL[option]}
              </option>
            ))}
          </select>
          {errors.sunlight && (
            <p className="mt-1 text-sm text-red-600">{errors.sunlight.message}</p>
          )}
        </div>

        {/* 증상 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">증상</label>
          <div className="space-y-2">
            {allSymptoms.map((symptom) => (
              <label key={symptom} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  value={symptom}
                  checked={watchedSymptoms.includes(symptom)}
                  {...register("symptoms")}
                  className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <span className="text-sm text-gray-700">{SYMPTOM_LABEL[symptom]}</span>
              </label>
            ))}
          </div>
          {errors.symptoms && (
            <p className="mt-1 text-sm text-red-600">{errors.symptoms.message}</p>
          )}
        </div>

        {/* 노트 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
            노트
          </label>
          <textarea
            id="note"
            rows={4}
            {...register("note")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="식물 상태나 특이사항을 기록해주세요..."
          />
          {errors.note && (
            <p className="mt-1 text-sm text-red-600">{errors.note.message}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">최대 1000자까지 입력 가능합니다.</p>
        </div>

        {/* 버튼 */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "저장 중..." : "저장"}
          </button>
        </div>
      </form>
    </div>
  );
}

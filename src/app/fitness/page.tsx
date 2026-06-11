import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import WeightChart from "./WeightChart";

export const metadata: Metadata = {
  title: "Fitness Journey",
  description: "健身记录：训练计划、饮食与体重变化",
};

const STATS = [
  { label: "身高", value: "178", unit: "cm" },
  { label: "当前体重", value: "58", unit: "kg" },
  { label: "目标体重", value: "70", unit: "kg" },
  { label: "还差", value: "12", unit: "kg" },
];

const PLAN = [
  { day: "周一", focus: "胸 + 三头", detail: "卧推 / 上斜哑铃推 / 绳索下压" },
  { day: "周三", focus: "背 + 二头", detail: "引体向上 / 划船 / 弯举" },
  { day: "周五", focus: "腿 + 肩", detail: "深蹲 / 硬拉 / 侧平举" },
  { day: "每天", focus: "饮食", detail: "三餐 + 加餐，蛋白质 ≥ 120g" },
];

const DIET = [
  { meal: "早餐", food: "鸡蛋 ×3、燕麦牛奶、香蕉" },
  { meal: "午餐", food: "米饭、鸡胸肉/牛肉、蔬菜" },
  { meal: "加餐", food: "酸奶、坚果、全麦面包" },
  { meal: "晚餐", food: "米饭、鱼虾/瘦肉、蔬菜" },
];

export default function FitnessPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-16">
      <h1 className="text-3xl font-bold mb-2">Fitness Journey</h1>
      <p className="text-muted mb-10">增重计划：58kg → 70kg，记录每一步</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="rounded-xl border border-line bg-surface p-5 text-center">
              <p className="text-3xl font-bold text-primary">
                {s.value}
                <span className="text-sm font-normal text-muted ml-1">{s.unit}</span>
              </p>
              <p className="text-sm text-muted mt-1">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <section className="mb-14">
          <h2 className="text-xl font-bold mb-6">体重变化</h2>
          <div className="rounded-xl border border-line bg-surface p-6">
            <WeightChart />
          </div>
        </section>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-5 mb-14">
        <Reveal>
          <section className="rounded-xl border border-line bg-surface p-6 h-full">
            <h2 className="text-xl font-bold mb-5">训练计划</h2>
            <ul className="space-y-4">
              {PLAN.map((p) => (
                <li key={p.day} className="flex gap-4 text-sm">
                  <span className="text-primary font-mono w-10 shrink-0">{p.day}</span>
                  <div>
                    <p className="font-medium">{p.focus}</p>
                    <p className="text-muted mt-0.5">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal delay={0.08}>
          <section className="rounded-xl border border-line bg-surface p-6 h-full">
            <h2 className="text-xl font-bold mb-5">饮食记录</h2>
            <ul className="space-y-4">
              {DIET.map((d) => (
                <li key={d.meal} className="flex gap-4 text-sm">
                  <span className="text-accent font-mono w-10 shrink-0">{d.meal}</span>
                  <p className="text-muted">{d.food}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>

      <Reveal>
        <section>
          <h2 className="text-xl font-bold mb-6">成长照片墙</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {["第 1 月", "第 3 月", "第 6 月", "第 12 月"].map((m) => (
              <div
                key={m}
                className="aspect-3/4 rounded-xl border border-dashed border-line flex items-center justify-center text-muted text-sm"
              >
                {m} · 待记录
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}

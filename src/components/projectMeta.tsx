/** 项目分类、封面与无封面时的占位图（首页与项目页共用） */

export const PROJECT_CATEGORY: Record<string, string> = {
  "AI 聊天回忆馆": "AI 应用",
  "FitPiece 拼图游戏": "Web 游戏",
  "诗云 · 中华诗词星图": "数据可视化",
  "本站 Jing's Lab": "Web",
  "学生管理系统": "数据库",
};

export const PROJECT_COVER: Record<string, string> = {
  "诗云 · 中华诗词星图": "/projects/shiyun.png",
  "FitPiece 拼图游戏": "/projects/fitpiece.png",
  "本站 Jing's Lab": "/projects/jingslab.png",
};

const PLACEHOLDER_GRADIENT: Record<string, string> = {
  "AI 聊天回忆馆": "linear-gradient(135deg, #5e5ce6 0%, #bf5af2 55%, #ff375f 100%)",
  "学生管理系统": "linear-gradient(135deg, #0a84ff 0%, #30d158 100%)",
};

export function ProjectPlaceholder({ name }: { name: string }) {
  const short = name.replace(/\s.*$/, "").slice(0, 6);
  return (
    <div
      className="absolute inset-0 grid place-items-center"
      style={{ background: PLACEHOLDER_GRADIENT[name] ?? "linear-gradient(135deg, #0071e3, #7d5cf5)" }}
    >
      <span className="text-[40px] font-semibold tracking-[-.03em] text-white/95 drop-shadow-sm">{short}</span>
    </div>
  );
}

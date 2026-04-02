import Link from "next/link";
import Header from "@/components/layout/Header";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        {/* Hero Section */}
        <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
            실전 그대로,
            <br />
            <span className="text-primary">AI가 코치하는 OPIc</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-text-light">
            배경설문 시뮬레이션 기반 실전 모의고사를 풀고, AI가 발음 / 문법 /
            내용 / 유창성을 분석해 IH~AL 등급 달성의 최단 경로를 안내합니다.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/survey">
              <Button size="lg">모의고사 시작</Button>
            </Link>
            <Link href="/model-answers">
              <Button size="lg" variant="outline">
                모범답안 보기
              </Button>
            </Link>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="mx-auto grid max-w-4xl gap-6 px-4 pb-16 sm:grid-cols-3">
          <FeatureCard
            icon="🎯"
            title="배경설문 시뮬레이션"
            desc="실제 OPIc과 동일한 12개 카테고리에서 주제를 선택하면 맞춤형 질문이 자동 생성됩니다."
          />
          <FeatureCard
            icon="🤖"
            title="AI 4축 피드백"
            desc="발음, 문법, 내용 구성, 유창성을 각각 분석하고 구체적인 개선 방향을 제시합니다."
          />
          <FeatureCard
            icon="📊"
            title="학습 대시보드"
            desc="모의고사 성적 추이, 주제별 강약점을 한눈에 파악하고 효율적으로 학습하세요."
          />
        </section>
      </main>
    </>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 text-center">
      <span className="text-3xl">{icon}</span>
      <h3 className="mt-3 text-base font-semibold text-text">{title}</h3>
      <p className="mt-2 text-sm text-text-light">{desc}</p>
    </div>
  );
}

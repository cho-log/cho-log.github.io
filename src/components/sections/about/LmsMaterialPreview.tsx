import Image from "next/image";
import { CourseTabs } from "@/src/components/sections/about/CourseTabs";

const MATERIALS = [
  {
    id: "mini-lecture",
    emoji: "📖",
    label: "미니강의",
    description: [
      "미션에 필요한 핵심 개념을 그림과 짧은 글로 설명해요.",
      "미션을 시작하기 전에 스터디원들과 함께 읽고, 낯선 개념을 짚어 보세요.",
    ],
    src: "/lms-mini-lecture.webp",
    alt: "스프링 입문 LMS의 HTTP 미니강의. 브라우저가 서버에 요청을 보내고 응답을 받아 페이지를 표시하는 과정을 그림과 글로 설명해요.",
  },
  {
    id: "practice",
    emoji: "💻",
    label: "실습",
    description: [
      "예제 코드를 따라 작성하고 실행하면서 배운 개념이 코드에 어떻게 쓰이는지 확인할 수 있어요.",
      "스터디원들과 코드를 조금씩 바꿔 가며 실행 결과를 비교해 보세요.",
    ],
    src: "/lms-practice.webp",
    alt: "스프링 입문 LMS의 API Web Application 만들기 실습. GreetingController 예제 코드와 GET 요청에 따라 인사말을 반환하는 방법이 나와 있어요.",
  },
  {
    id: "learning-test",
    emoji: "✅",
    label: "학습 테스트",
    description: [
      "제공된 테스트를 통과하도록 코드를 작성하며 기능의 사용법을 익힐 수 있어요.",
      "미션에 필요한 기능이 낯선 스터디원에게는 관련 학습 테스트를 먼저 안내해 주세요.",
    ],
    src: "/lms-learning-test.webp",
    alt: "스프링 입문 LMS의 학습 테스트 화면. 왼쪽 학습 목차와 DELETE 요청·응답 예시, MemberController.delete 메서드를 구현해 학습 테스트를 통과시키는 수행 방법이 나와 있어요.",
  },
  {
    id: "mission-requirements",
    emoji: "🚀",
    label: "미션",
    description: [
      "스터디원들이 구현할 단계별 요구사항과 학습 키워드를 제공해요.",
      "리드는 이를 바탕으로 스터디를 계획하고, 함께 학습할 내용을 정할 수 있어요.",
    ],
    src: "/lms-mission-requirements.webp",
    alt: "스프링 입문 LMS의 미션 요구사항 화면. 왼쪽 단계별 목차와 예약 추가·취소 API 구현 요구사항, 예약 관리 예시 화면이 나와 있어요.",
  },
] as const;

export function LmsMaterialPreview() {
  return (
    <section aria-labelledby="lms-preview-title" className="mt-lg">
      <svg
        aria-hidden="true"
        className="mx-auto mb-lg h-8 w-8 animate-bounce text-secondary motion-reduce:animate-none"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
      <h3
        id="lms-preview-title"
        className="text-headline-lg-mobile text-on-surface md:text-headline-lg"
      >
        LMS 학습 자료 미리보기
      </h3>

      <CourseTabs
        idPrefix="lms"
        tabListLabel="LMS 학습 자료"
        className="mt-lg"
        listClassName="grid grid-cols-2 sm:flex sm:flex-wrap"
        tabs={MATERIALS.map((material) => ({
          id: material.id,
          label: (
            <span className="flex items-center justify-center gap-sm">
              <span aria-hidden="true">{material.emoji}</span>
              {material.label}
            </span>
          ),
          description: (
            <p className="text-body-md text-pretty text-on-surface-variant md:whitespace-pre-line">
              {material.description.join("\n")}
            </p>
          ),
          content: (
            <a
              href={material.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${material.label} LMS 화면 크게 보기 (새 탭)`}
              className="block cursor-zoom-in rounded-lg border border-outline-variant transition-colors hover:border-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src={material.src}
                alt={material.alt}
                width={3678}
                height={1834}
                className="h-auto w-full rounded-lg"
              />
            </a>
          ),
        }))}
      />
    </section>
  );
}

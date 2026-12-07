import Image from "next/image";

const MATERIALS = [
  {
    id: "learning-test",
    label: "학습 테스트",
    title: "학습 테스트 – 스터디원을 위한 보조자료",
    description: [
      "미션에 필요한 개념이 낯설다면, 학습 테스트를 통해 기능의 사용법을 먼저 익힐 수 있어요.",
      "개념 설명과 실습 방법은 LMS의 학습 테스트 페이지에서 확인할 수 있어요.",
      "스터디원들에게 활용 방법을 안내해주세요.",
    ],
    src: "/lms-learning-test.webp",
    alt: "스프링 입문 LMS의 학습 테스트 화면. 왼쪽 학습 목차와 DELETE 요청·응답 예시, MemberController.delete 메서드를 구현해 학습 테스트를 통과시키는 수행 방법이 나와 있어요.",
  },
  {
    id: "mission-requirements",
    label: "미션 요구사항",
    title: "미션 – 스터디에서 함께 학습할 과제",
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
    <div className="mt-lg">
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
      <h3 className="text-headline-lg-mobile text-on-surface md:text-headline-lg">
        LMS 학습 자료 미리보기
      </h3>

      <div className="mt-xl flex flex-col gap-16">
        {MATERIALS.map((material) => (
          <article key={material.id} aria-labelledby={`${material.id}-title`}>
            <h4
              id={`${material.id}-title`}
              className="text-headline-md text-on-surface"
            >
              {material.title}
            </h4>
            <p
              className={`mt-md text-body-md text-on-surface-variant ${
                material.id === "learning-test"
                  ? "whitespace-pre-line"
                  : "md:whitespace-pre-line"
              }`}
            >
              {material.description.join("\n")}
            </p>
            <a
              href={material.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${material.label} LMS 화면 크게 보기 (새 탭)`}
              className="mt-lg block cursor-zoom-in rounded-lg border border-outline-variant focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src={material.src}
                alt={material.alt}
                width={3678}
                height={1834}
                className="h-auto w-full rounded-lg"
              />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

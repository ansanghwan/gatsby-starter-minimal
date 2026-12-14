import * as React from "react";
import { Link } from "gatsby";
import Layout from "../../components/layout";
import Seo from "../../components/seo";

const projects = [
  {
    title: "운영 코드와 충돌 없이 신규 구축 산출물 통합",
    slug: "hddfs-honey-post",
  },
  {
    title: "React 환경의 구현 기준을 조율하고 재사용 가능한 공통 UI 구성",
    slug: "hanwhalife-post",
  },
  {
    title: "형상관리 부재를 파악하고 Git 기반 협업 체계 구축",
    slug: "woongjin-smartall-post",
  },
  {
    title:
      "실무에 처음 적용한 반응형 웹 프로젝트, 과업 완수를 넘어 핵심 역량으로",
    slug: "ebs-responsive-post",
  },
  {
    title: "구축 업체 철수에 대비한 인수인계 주도 및 운영 업무 연속성 확보",
    slug: "kbmydata-post",
  },
  {
    title: "기존 UI의 웹 접근성 개선과 후속 개발을 위한 인수인계 체계화",
    slug: "tworld-troaming-post",
  },
  {
    title: "개발팀의 적용 부담을 고려한 유연한 산출물 제공",
    slug: "lg-multishop-post",
  },
  {
    title:
      "실제 진행 상태를 점검해 프로젝트 리스크를 드러내고 대응 방향 구체화",
    slug: "airbucheon-post",
  },
];

export default function FeaturedProjectsPage() {
  return (
    <Layout
      pageTitle="이렇게 일해왔습니다."
      pageClassName="sanghwan-portfolio--featured"
    >
      <p className="featured-intro">
        제가 일하는 방식을 가장 잘 보여주는 프로젝트들입니다.{" "}
        <br className="featured-intro__break" />
        프로젝트마다 마주한 문제와 해결 과정을 담았습니다.
      </p>
      <section aria-label="대표 프로젝트">
        <ul className="featured-projects">
          {projects.map((project) => (
            <li key={project.title}>
              <Link
                className="featured-project"
                to={`/project-blog/${project.slug}/`}
              >
                <span className="featured-project__title">{project.title}</span>
                <span className="featured-project__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="featured-more">
        <p>더 많은 프로젝트가 궁금하신가요?</p>
        <Link to="/project-all/">
          전체 프로젝트 보기 <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </Layout>
  );
}

export const Head = () => <Seo title="이렇게 일해왔습니다" />;

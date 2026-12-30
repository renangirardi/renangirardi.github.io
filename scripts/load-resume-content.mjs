// What each résumé PDF says, from the content the site shows.
import { loadTypeScript, refuseImport } from "./load-typescript.mjs";

const content = (name) => loadTypeScript(`src/app/core/content/${name}.ts`);

export function loadResumeContent() {
  const translatedText = loadTypeScript(
    "src/app/core/utils/translated-text/translated-text.ts",
  );
  const { buildResumeContent, listEmailAddresses, listStrings } =
    loadTypeScript(
      "src/app/core/utils/build-resume-content/build-resume-content.ts",
      (name) =>
        name.endsWith("/translated-text") ? translatedText : refuseImport(name),
    );
  const { RESUME_PDF_TEXTS, LINKEDIN_ADDRESS } = content("resume-pdf-texts");
  const sources = {
    opening: content("opening-texts").OPENING_TEXTS,
    summary: content("resume-summary-texts").RESUME_SUMMARY_TEXTS,
    experience: content("resume-experience-texts").RESUME_EXPERIENCE_TEXTS,
    skills: content("resume-skills-texts").RESUME_SKILLS_TEXTS,
    education: content("resume-education-texts").RESUME_EDUCATION_TEXTS,
    certificates: content("resume-certificates-texts")
      .RESUME_CERTIFICATES_TEXTS,
    pdf: RESUME_PDF_TEXTS,
    linkedInAddress: LINKEDIN_ADDRESS,
  };
  return {
    contents: ["en", "pt-BR"].map((language) =>
      buildResumeContent(sources, language),
    ),
    fileNameOf: (language) => RESUME_PDF_TEXTS.fileName[language],
    listEmailAddresses,
    listStrings,
  };
}

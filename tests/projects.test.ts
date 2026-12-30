import { describe, expect, it } from "vitest";

import { contact, projects } from "../src/data/projects";

describe("dados do portfólio", () => {
  it("lista os 9 projetos na ordem de destaque", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "DevMock",
      "DevMock Action",
      "pwa-doctor",
      "ConsultaSim",
      "AnotaSim",
      "Resume AI",
      "Meus Livros Virtuais",
      "AgendaSim",
      "Bruna Nicoli Furtado",
    ]);
  });

  it("tem ids únicos, descrição curta e campos obrigatórios", () => {
    const ids = new Set(projects.map((project) => project.id));

    expect(ids.size).toBe(projects.length);

    for (const project of projects) {
      expect(project.description.length).toBeLessThanOrEqual(220);
      expect(project.description.length).toBeGreaterThan(40);
      expect(project.screenshot).toMatch(/^\/work\/.+\.webp$/);
      expect(project.tags.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("usa apenas URLs https e traz um case com bullets decisão → resultado", () => {
    for (const project of projects) {
      for (const url of [project.url, project.repo].filter(Boolean) as string[]) {
        expect(url.startsWith("https://")).toBe(true);
      }

      expect(project.case?.length ?? 0).toBeGreaterThanOrEqual(3);
    }
  });

  it("mantém os contatos do dono no rodapé e na seção de contato", () => {
    expect(contact.github).toBe("https://github.com/GabrielLeandroSilva");
    expect(contact.linkedin).toContain("linkedin.com/in/gleandro0795");
    expect(contact.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});

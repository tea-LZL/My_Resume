import { TestBed } from "@angular/core/testing";

import { portfolioProjects } from "../../data/portfolio.data";
import { Project } from "../../interfaces/project";
import { ProjectsComponent } from "./projects.component";

describe("ProjectsComponent", () => {
  let component: ProjectsComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();
    component = TestBed.createComponent(ProjectsComponent).componentInstance;
  });

  it("exposes every shared project in portfolio order", () => {
    expect(component.projects).toEqual(portfolioProjects);
    expect(component.projects.map((project) => project.title)).toEqual([
      "Asterisk",
      "Origami",
      "Buoy",
      "Weathering With Go API",
      "GenPass",
    ]);
  });

  it("keeps repository links public and uses the right provider label", () => {
    for (const project of component.projects) {
      expect(project.repositoryUrl).toMatch(/^https:\/\/(github|gitlab)\.com\//);
      expect(["GitHub", "GitLab"]).toContain(project.repositoryLabel);
    }
  });

  it("falls back to the cover image when a gallery is absent", () => {
    const project: Project = {
      id: "example",
      title: "Example",
      summary: "",
      description: "",
      tags: [],
      repositoryUrl: "https://github.com/example/example",
      repositoryLabel: "GitHub",
      coverImageUrl: "assets/projects/example-icon.png",
      featured: false,
    };

    expect(component.imagesFor(project)).toEqual(["assets/projects/example-icon.png"]);
  });

  it("shows the cover before extra gallery images", () => {
    const project: Project = {
      id: "example",
      title: "Example",
      summary: "",
      description: "",
      tags: [],
      repositoryUrl: "https://github.com/example/example",
      repositoryLabel: "GitHub",
      coverImageUrl: "assets/projects/example.webp",
      gallery: ["assets/projects/example-2.webp"],
      featured: false,
    };

    expect(component.imagesFor(project)).toEqual([
      "assets/projects/example.webp",
      "assets/projects/example-2.webp",
    ]);
  });
});
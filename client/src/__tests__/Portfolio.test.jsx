import payments from "../media/payments.svg";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "../App";
import { projects } from "../data/projects";
import { experience } from "../data/experience";

// PDF.js needs a real browser and a worker. Exercise the reader's routing here.
vi.mock("../pages/Resume", () => ({ default: () => <h1>Résumé</h1> }));

beforeEach(() => {
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});

function visit(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("the introduction describes capabilities without employer or client examples", () => {
  visit("/");
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveAccessibleName("Fullstack Software Engineer");
  expect(document.title).toBe("Jonas Sebera | Fullstack Software Engineer");
  const introduction = heading.closest("section");
  expect(introduction).toHaveTextContent("Web2 and Web3");
  expect(introduction).toHaveTextContent("machine learning");
  expect(introduction).toHaveTextContent("smart contracts");
  expect(introduction).not.toHaveTextContent(/safari|booking|stablecoin|mobile money|mineral|\bAPIs?\b/i);
  for (const { company } of experience) {
    expect(introduction).not.toHaveTextContent(company);
  }
  expect(screen.getByRole("contentinfo")).toHaveTextContent("open to new roles");
});

test.each([
  ["Telegram", "https://t.me/OxJonaseb11"],
  ["WhatsApp", "https://wa.me/250795107436"],
])("%s is available in the introduction and footer", (name, url) => {
  visit("/");
  for (const region of ["main", "contentinfo"]) {
    const link = within(screen.getByRole(region)).getByRole("link", { name });
    expect(link).toHaveAttribute("href", url);
    expect(link).toHaveAttribute("target", "_blank");
  }
});

test("home features three projects and links to the full archive", async () => {
  const user = userEvent.setup();
  visit("/");
  const titles = () => screen.getAllByRole("heading", { level: 3 }).map(node => node.textContent);
  expect(titles()).toEqual(["NikoPay", "Tarsier Safaris", "VTrust Africa"]);
  await user.click(screen.getByRole("link", { name: "All projects" }));
  expect(screen.getByRole("heading", { name: "All projects" })).toBeInTheDocument();
  expect(document.title).toBe("All projects | Jonas Sebera");
  expect(titles().slice(-2)).toEqual(["Stone Proof Labs", "Digicert"]);
  expect(screen.getAllByRole("listitem")).toHaveLength(projects.length);
  expect(screen.queryByText("Socialite")).not.toBeInTheDocument();
  expect(screen.queryByText(/Clear Choice Photo Booth|MyBoothHQ/i)).not.toBeInTheDocument();
  for (const { slug, name } of projects) {
    expect(screen.getByText(name).closest("a")).toHaveAttribute("href", `/projects/${slug}`);
  }
});

test.each([
  ["NikoPay", "https://nikopay.to/"],
  ["PlayHold", "https://playhold.io/"],
  ["VTrust Africa", "https://vtrust.africa/"],
])("the archive opens %s and links to its public site", async (name, url) => {
  const user = userEvent.setup();
  visit("/projects");
  await user.click(screen.getByRole("link", { name: new RegExp(`^${name} `) }));
  const article = within(screen.getByRole("article"));
  expect(document.title).toBe(`${name} | Jonas Sebera`);
  expect(article.getByRole("heading", { name })).toBeInTheDocument();
  expect(article.getByRole("link", { name: "Visit website" })).toHaveAttribute("href", url);
  expect(article.getByRole("img", { name: new RegExp(name) })).toBeInTheDocument();
});

test("NikoPay shows the conversion illustration on cards and the screenshot on its page", async () => {
  const user = userEvent.setup();
  visit("/");
  const card = () => screen.getByRole("link", { name: /^NikoPay / });
  expect(card().querySelector("img")).toHaveAttribute("src", payments);
  await user.click(screen.getByRole("link", { name: "All projects" }));
  expect(card().querySelector("img")).toHaveAttribute("src", payments);
  await user.click(card());
  expect(screen.getByRole("img", { name: /NikoPay/ })).toHaveAttribute("src", expect.stringMatching(/nikopay-0\.webp$/));
});

test("VTrust describes Soroban contracts on Stellar in the archive and work history", async () => {
  const user = userEvent.setup();
  visit("/");
  const job = screen.getByText("VTrust Africa", { selector: "summary strong" }).closest("details");
  await user.click(within(job).getByText("VTrust Africa"));
  expect(job).toHaveTextContent(/Soroban.*Rust.*Stellar/);
  expect(job).not.toHaveTextContent(/Solidity|Foundry/);
  await user.click(screen.getByRole("link", { name: "All projects" }));
  await user.click(screen.getByRole("link", { name: /^VTrust Africa .*Stellar/ }));
  const article = screen.getByRole("article");
  expect(article).toHaveTextContent("Rust, Soroban SDK, Stellar");
  expect(article).not.toHaveTextContent(/Solidity|Foundry/);
});

test("portfolio copy omits commas before list conjunctions", () => {
  visit("/");
  const copy = [document.body.textContent, JSON.stringify(projects), JSON.stringify(experience)];
  expect(copy.join(" ")).not.toMatch(/,\s+(and|or|nor)\b/i);
});

test.each(["/projects/socialite", "/projects/single-project/0"])("retired project %s is no longer served", path => {
  visit(path);
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

test("next project wraps from the end of the current archive to the first project", () => {
  visit(`/projects/${projects[projects.length - 1].slug}`);
  const next = within(screen.getByRole("article")).getByRole("link", { name: projects[0].name });
  expect(next).toHaveAttribute("href", `/projects/${projects[0].slug}`);
});

test.each(projects.filter(project => project.id != null))("old project $id leads to $name and its gallery", async ({ id, name, images }) => {
  visit(`/projects/single-project/${id}`);
  expect(await screen.findByRole("heading", { name })).toBeInTheDocument();
  expect(within(screen.getByRole("article")).getAllByRole("img")).toHaveLength(images.length);
});

test.each(["Résumé", "View résumé"])("%s opens the reader in place without a download", async name => {
  const user = userEvent.setup();
  visit("/");
  const link = screen.getByRole("link", { name });
  expect(link).toHaveAttribute("href", "/#resume");
  expect(link).not.toHaveAttribute("download");
  expect(link).not.toHaveAttribute("target");
  await user.click(link);
  expect(await screen.findByRole("heading", { name: "Résumé" })).toBeInTheDocument();
  expect(document.title).toBe("Résumé | Jonas Sebera");
  await user.click(screen.getByRole("link", { name: "Skip to content" }));
  expect(screen.getByRole("main")).toHaveFocus();
  expect(screen.getByRole("heading", { name: "Résumé" })).toBeInTheDocument();
});

test("the reader stays on the current project", async () => {
  visit("/projects/tarsier");
  expect(screen.getByRole("link", { name: "Résumé" })).toHaveAttribute("href", "/projects/tarsier#resume");
});

test("the retired résumé path has no page", () => {
  visit("/resume");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

test("the lab is removed and UHI11 stays in experience", () => {
  visit("/");
  expect(screen.getByText(/Uniswap Hook Incubator .*UHI11/)).toBeInTheDocument();
  expect(document.querySelector('a[href="/lab"]')).toBeNull();
});

test("the lab route is retired", () => {
  visit("/lab");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});

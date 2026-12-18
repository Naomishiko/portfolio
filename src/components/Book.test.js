import { render, screen } from "@testing-library/react";
import Book from "./Book";

const bookUrl =
  "https://www.lulu.com/shop/naomi-shiko/the-beauty-product-dictionary/paperback/product-rm7r9jn.html";

test("shows the book instead of the logos showcase", () => {
  render(<Book />);

  expect(screen.getByText("The Beauty Product Dictionary")).toBeTruthy();
  expect(screen.getByText(/Beauty made clear/i)).toBeTruthy();
  expect(screen.queryByText(/Logos and brand marks/i)).toBeNull();
  expect(screen.queryByText("Aurelia")).toBeNull();
});

test("lists what is inside the book", () => {
  render(<Book />);

  expect(screen.getByText(/Inside, you/i)).toBeTruthy();
  expect(screen.getByText(/A–Z skincare dictionary/i)).toBeTruthy();
  expect(screen.getByText(/Interactive quizzes/i)).toBeTruthy();
  expect(screen.getByText(/Understand\. Choose\. Care\./i)).toBeTruthy();
});

test("links to the Lulu store page", () => {
  render(<Book />);

  const cta = screen.getByRole("link", { name: /Buy on Lulu/i });
  expect(cta.getAttribute("href")).toBe(bookUrl);
});

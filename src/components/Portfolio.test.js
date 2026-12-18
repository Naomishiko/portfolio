import { render, screen } from "@testing-library/react";
import Portfolio from "./Portfolio";

const bookUrl =
  "https://www.lulu.com/shop/naomi-shiko/the-beauty-product-dictionary/paperback/product-rm7r9jn.html";

test("renders every project card", () => {
  render(<Portfolio />);

  ["LeBron James Trivia", "Tic Tac Toe", "Duespy", "The Beauty Product Dictionary", "kids play club"].forEach(
    (title) => {
      expect(screen.getAllByRole("link", { name: new RegExp(title) }).length).toBeGreaterThan(0);
    }
  );
});

test("the book card links to its Lulu store page", () => {
  render(<Portfolio />);

  const links = screen.getAllByRole("link", { name: /The Beauty Product Dictionary/ });

  links.forEach((link) => {
    expect(link.getAttribute("href")).toBe(bookUrl);
    expect(link.textContent).toContain("Skincare reference guide");
    expect(link.querySelector(".work-slide__media--contain")).not.toBeNull();
  });
});

test("the YouTube channel card links to the channel", () => {
  render(<Portfolio />);

  const links = screen.getAllByRole("link", { name: /kids play club/i });

  links.forEach((link) => {
    expect(link.getAttribute("href")).toBe("https://www.youtube.com/@kidsplayclubb");
    expect(link.textContent).toContain("Nursery rhymes");
  });
});

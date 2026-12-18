import React from "react";
import { render, screen } from "@testing-library/react";
import Channel from "./Channel";

test("the channel section carries its hook and links to YouTube", () => {
  render(<Channel />);

  expect(screen.getByText("Kids Play Club")).toBeTruthy();
  expect(screen.getByText(/screen time that earns its keep/i)).toBeTruthy();

  const link = screen.getByRole("link", { name: /watch on youtube/i });
  expect(link.getAttribute("href")).toBe(
    "https://www.youtube.com/@kidsplayclubb"
  );
});

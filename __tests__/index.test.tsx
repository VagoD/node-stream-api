import { render, RenderResult, screen } from "@testing-library/react";
import { Layout } from "react-md";
import Home from "../pages";

describe("Home", () => {
  it("renders home page without crashing", () => {
    render(<Home />);
  });

  beforeEach(() => {
    render(<Home />);
  });

  it("shows Hello, world! title", () => {
    const element = screen.getByText("Hello, world!");

    expect(element).toBeDefined;
  });
});

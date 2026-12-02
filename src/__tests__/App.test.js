import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

const renderAt = (path, state) =>
  render(
    <MemoryRouter
      initialEntries={[{ pathname: path, state }]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );

describe("App", () => {
  test("renders the home page with a reserve button", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: /little lemon/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /reserve a table/i })).toBeInTheDocument();
  });

  test("navigates to the booking page", () => {
    renderAt("/");
    fireEvent.click(screen.getByRole("link", { name: /reserve a table/i }));
    expect(screen.getByRole("heading", { name: /reserve a table/i })).toBeInTheDocument();
  });

  test("confirmation page handles a missing booking", () => {
    renderAt("/confirmed");
    expect(screen.getByRole("heading", { name: /no booking found/i })).toBeInTheDocument();
  });

  test("confirmation page shows booking details", () => {
    renderAt("/confirmed", {
      name: "Lucy",
      email: "lucy@example.com",
      date: "2030-05-10",
      time: "18:00",
      guests: 4,
      occasion: "Birthday",
      seating: "outdoor",
    });
    expect(screen.getByRole("heading", { name: /booking is confirmed/i })).toBeInTheDocument();
    expect(screen.getByText("18:00")).toBeInTheDocument();
  });

  test("shows a not found page for unknown routes", () => {
    renderAt("/does-not-exist");
    expect(screen.getByRole("heading", { name: /page not found/i })).toBeInTheDocument();
  });
});

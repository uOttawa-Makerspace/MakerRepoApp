import { describe, it, expect } from "vitest";
import { ApiError, errorMessage } from "./client";

describe("errorMessage", () => {
  it("shows the fallback, not the server's text, for a server error", () => {
    // The shifts endpoint answers 500 when a stored repeat rule cannot be read; staff then see
    // the screen's own message and its Try Again button.
    const error = new ApiError(500, "internal_error", "Something went wrong");
    expect(errorMessage(error, "Failed to load shifts.")).toBe("Failed to load shifts.");
  });

  it("shows the fallback for a network failure", () => {
    expect(errorMessage(new ApiError(0, "network", "offline"), "Failed.")).toBe(
      "Failed.",
    );
  });

  it("shows the fallback for an error that is not an ApiError", () => {
    expect(errorMessage(new Error("boom"), "Failed.")).toBe("Failed.");
  });

  it("joins field messages for a 422", () => {
    const error = new ApiError(422, "validation_failed", "Validation failed", {
      start: ["is not a date"],
    });
    expect(errorMessage(error, "Failed.")).toBe("Validation failed: is not a date");
  });

  it("shows the server's message for other client errors", () => {
    expect(errorMessage(new ApiError(403, "forbidden", "Not allowed"), "Failed.")).toBe(
      "Not allowed",
    );
  });
});

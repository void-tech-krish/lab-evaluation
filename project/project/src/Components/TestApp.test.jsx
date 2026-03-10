import { render, screen, fireEvent } from "@testing-library/react";
import TestApp from "./TestApp";
import "@testing-library/jest-dom";

test("button click shows Test Case Passed", () => {

    // render component
    render(<TestApp />);

    // check initial message
    expect(
        screen.getByText(/click the button to test/i)
    ).toBeInTheDocument();

    // simulate button click
    fireEvent.click(screen.getByText("Test Button"));

    // check updated message
    expect(
        screen.getByText("Test Case Passed")
    ).toBeInTheDocument();

});
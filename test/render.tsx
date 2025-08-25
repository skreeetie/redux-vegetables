import { render as testingLibraryRender } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../src/store/store";
import { MantineProvider } from "@mantine/core";

export const render = (ui: React.ReactNode) => {
  return testingLibraryRender(<>{ui}</>, {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>
        <MantineProvider env="test">{children}</MantineProvider>
      </Provider>
    ),
  });
};

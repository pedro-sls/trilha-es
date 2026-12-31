// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeProgressService } from "../testing/fake-progress-service";
import { AccountMenu } from "./account-menu";
import { AccountNotices } from "./account-notices";

const service = createFakeProgressService();
vi.mock("@/composition/browser", () => ({ getProgressService: () => service }));

const user = { id: "u1", displayName: "Ana" };
const click = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("button", { name }));

describe("account", () => {
  beforeEach(() => vi.clearAllMocks());

  it("offers no sign-in when accounts are disabled", () => {
    service.set({ accountsEnabled: false });

    render(<AccountMenu />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("deletes the account only after confirmation", async () => {
    service.set({ accountsEnabled: true, user });
    render(<AccountMenu />);

    await click(/Ana/);
    await click("Apagar conta");
    expect(service.deleteAccount).not.toHaveBeenCalled();
    const [, confirm] = screen.getAllByRole("button", { name: "Apagar conta" });
    await userEvent.click(confirm);

    expect(service.deleteAccount).toHaveBeenCalledOnce();
  });

  it("welcomes a student once per device", async () => {
    service.set({ accountsEnabled: true, user });
    const first = render(<AccountNotices />);
    await click("Entendi");
    first.unmount();

    render(<AccountNotices />);

    expect(screen.queryByText(/Boas-vindas/)).not.toBeInTheDocument();
  });

  it("announces errors", () => {
    service.set({ error: "Não foi possível salvar." });

    render(<AccountNotices />);

    expect(screen.getByText(/Não foi possível salvar/)).toBeInTheDocument();
  });
});

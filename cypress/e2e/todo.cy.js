const fmt = (d) => d.toISOString().slice(0, 10);
const futureYmd = (days = 7) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return fmt(d);
};
const pastYmd = (days = 2) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return fmt(d);
};

describe("todo application", () => {
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  it("Loads page and shows two todos from start", () => {
    cy.contains("My todos").should("exist");

    cy.get('[data-testid="todo-item"]').should("have.length.at.least", 2);

    cy.contains("Finished todo")
      .closest('[data-testid="todo-item"]')
      .should("have.class", "completed");
    cy.contains("Unfinished todo")
      .closest('[data-testid="todo-item"]')
      .should("not.have.class", "completed");
  });

  it("Add one todo and then remove it", () => {
    const ymd = futureYmd(7);
    const title = "First test todo";

    cy.get('[data-testid="text-input"]').type(title);
    cy.get('[data-testid="date-input"]').clear().type(ymd);
    cy.get('[data-testid="text-input"]').type("{enter}");
    cy.contains('[data-testid="todo-item"]', title)
      .as("lastTodo")
      .should("exist");

    cy.get("@lastTodo")
      .find('[data-testid="todo-item-button"]')
      .click({ force: true });

    cy.contains('[data-testid="todo-item-label"]', title).should("not.exist");
  });

  it("Marks a unfinished todo as finished", () => {
    cy.contains("Unfinished todo")
      .closest('[data-testid="todo-item"]')
      .as("todo");
    cy.get("@todo").find('[data-testid="todo-item-toggle"]').click();
    cy.get("@todo").should("have.class", "completed");
  });

  it("Can uncheck a completed todo", () => {
    cy.contains("Finished todo")
      .closest('[data-testid="todo-item"]')
      .as("todo");
    cy.get("@todo").should("have.class", "completed");
    cy.get("@todo").find('[data-testid="todo-item-label"]').click();
    cy.get("@todo").should("not.have.class", "completed");
  });

  it("Shows overdue indicator for todos with passed deadline", () => {
    cy.contains("Unfinished todo")
      .closest('[data-testid="todo-item"]')
      .as("unfinished");
    cy.get("@unfinished").find('[aria-label="försenad"]').should("exist");
    cy.contains("Finished todo")
      .closest('[data-testid="todo-item"]')
      .as("finished");
    cy.get("@finished").find('[aria-label="försenad"]').should("not.exist");
  });

  it("Shows only completed todos when filtering on completed", () => {
    cy.contains("My todos").should("exist");
    cy.contains("a", "Completed").click();

    cy.contains("Finished todo")
      .closest('[data-testid="todo-item"]')
      .as("finished");
    cy.get("@finished").should("have.class", "completed");
    cy.contains("Unfinished todo").should("not.exist");
    cy.get('[data-testid="todo-item"]').each(($li) => {
      cy.wrap($li).should("have.class", "completed");
    });
  });

  it("shows only active (unfinished) todos when filtering on active", () => {
        cy.contains("My todos").should("exist");
    cy.contains("a", "Active").click();

    cy.contains("Unfinished todo")
      .closest('[data-testid="todo-item"]')
      .as("unfinished");
    cy.get("@unfinished").should("not.have.class", "completed");
    cy.contains("Finished todo").should("not.exist");
    cy.get('[data-testid="todo-item"]').each(($li) => {
      cy.wrap($li).should("not.have.class", "completed");
    });
  });

  it("sorts initial todos by deadline ascending", () => {
  cy.get('[data-testid="sort-select"]').select("deadlineAsc");

  cy.get('[data-testid="todo-item-label"]').then(($labels) => {
    const texts = [...$labels].map((el) => el.textContent);

    const indexFinished = texts.indexOf("Finished todo");
    const indexUnfinished = texts.indexOf("Unfinished todo");

    expect(indexUnfinished).to.be.lessThan(indexFinished);
  });
});

it("Sorts todos by name ascending", () => {
  const first = "Zebra";
  const second = "Apa";
  const ymd = futureYmd(5);

  cy.get('[data-testid="text-input"]').type(first);
  cy.get('[data-testid="date-input"]').clear().type(ymd);
  cy.get('[data-testid="text-input"]').type("{enter}");

  cy.get('[data-testid="text-input"]').type(second);
  cy.get('[data-testid="date-input"]').clear().type(ymd);
  cy.get('[data-testid="text-input"]').type("{enter}");

  cy.get('[data-testid="sort-select"]').select("nameAsc");

  cy.get('[data-testid="todo-item-label"]').then(($labels) => {
    const texts = [...$labels].map((el) => el.textContent);

    const indexApa = texts.indexOf("Apa");
    const indexZebra = texts.indexOf("Zebra");
    expect(indexApa).to.be.lessThan(indexZebra);
  });
});

});

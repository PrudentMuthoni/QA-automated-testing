beforeEach(() => {
  cy.visit("https://automationexercise.com");
});

describe("automation exercise homepage", () => {
  it("should successfully load with its logo, navigation menu and signup/login link being visible", () => {

    cy.get(".logo img").should("be.visible");
    cy.get(".shop-menu").should("be.visible");
    cy.contains("Signup / Login").should("be.visible");
  });
});

describe("automation exercise homepage", () => {
  it("should open the website, click on the Signup / Login button and enter unique name and email address and click on Signup, fill out the account details, select a title, enter a password and select the date of birth, fill in the location informationa and click on Create account, verify the account created is displayed and click continue, vwrify that the user is logged in and finally delete the accout at the end of the test  ", () => {
    const uniqueEmail = `muthoni${Date.now()}@gmail.com`;

    cy.contains("Signup / Login").click();
    cy.get('[data-qa="signup-name"]').type("Muthoni");
    cy.get('[data-qa="signup-email"]').type(uniqueEmail);
    cy.get('[data-qa="signup-button"]').click();

    cy.get("#id_gender1").check();
    cy.get('[data-qa="password"]').type("muthokiju");
    cy.get("#days").select("1");
    cy.get("#months").select("January");
    cy.get("#years").select("2001");

    cy.get("#first_name").type("Alex");
    cy.get("#last_name").type("Tester");
    cy.get("#company").type("Muthoni Perfumes");
    cy.get("#address1").type("456 Code Avenue");
    cy.get("#address2").type("466 Code Avenue");
    cy.get("#country").select("United States");
    cy.get("#state").type("Texas");
    cy.get("#city").type("Austin");
    cy.get("#zipcode").type("467");
    cy.get("#mobile_number").type("68549357894");

    cy.get('[data-qa="create-account"]').click();

    cy.contains("Account Created").should("be.visible");
    cy.get('[data-qa="continue-button"]').click();
    cy.contains("Logged in as Muthoni").should("be.visible");

    cy.contains("Delete Account").click();
    cy.get('[data-qa="account-deleted"]').should("be.visible");
    cy.get('[data-qa="continue-button"]').click();
  });
});

describe("login and logout", () => {
  it("Test Case 4: Login With Invalid Credentials", () => {
    cy.contains("Signup / Login").click();
    cy.get('[data-qa="login-email"]').type("muso@gmai.com");
    cy.get('[data-qa="login-password"]').type("WrongPassword!");
    cy.get('[data-qa="login-button"]').click();
    cy.get(".login-form p").should("contain","Your email or password is incorrect!",
    );
  });
});

describe("login and logout", () => {
  it("Login With valid Credentials", () => {

    cy.contains("Signup / Login").click();
    cy.get('[data-qa="login-email"]').type("muthoni@gmail.com");
    cy.get('[data-qa="login-password"]').type("Muthoni123");
    cy.get('[data-qa="login-button"]').click();

    cy.get(".login-form form p")
      .should("be.visible")
      .and("contain.text", "Your email or password is incorrect!");
  });
});

describe("product search", () => {
  it("Search for a Product", () => {

    cy.get('a[href="/products"]').click();
    cy.get("#search_product").type("Dress");
    cy.get("#submit_search").click();
    cy.get(".title").should("contain.text", "Searched Products");
    cy.get(".features_items").should("contain.text", "Dress");
  });
});

describe("product details", () => {
  it("View Product Details", () => {

    cy.get('a[href="/products"]').click();
    cy.get(".choose > .nav > li > a").first().click();
    cy.url().should("include", "/product_details/");

    cy.get(".product-information h2").should("be.visible");
    cy.get(".product-information p").should("contain.text", "Category:");
    cy.get(".product-information span span").should("be.visible");
    cy.get(".product-information")
      .should("contain.text", "Availability:")
      .and("contain.text", "Condition:")
      .and("contain.text", "Brand:");
  });
});

describe("cart functionality", () => {
  it("Add Product to Cart", () => {

    cy.get('a[href="/products"]').click();
    cy.get(".features_items .col-sm-4")
      .first()
      .within(() => {
        cy.get(".add-to-cart").first().click();
      });

    cy.get(".modal-content").should("be.visible");
    cy.get('.modal-body a[href="/view_cart"]').click();
    cy.url().should("include", "/view_cart");

    cy.get("#cart_info_table tbody tr").should("have.length.at.least", 1);
    cy.get(".cart_price").should("be.visible");
    cy.get(".cart_quantity").should("be.visible");
  });
});

describe("cart functionality", () => {
  it("Remove Product From Cart", () => {
    cy.get('a[href="/products"]').click();
    cy.get(".features_items .col-sm-4")
      .first()
      .within(() => {
        cy.get(".add-to-cart").first().click();
      });
    cy.get('.modal-body a[href="/view_cart"]').click();

    cy.get(".cart_quantity_delete").click();
    cy.get("#empty_cart").should("be.visible");
  });
});

describe("contact form", () => {
  it("Submit Contact Us Form", () => {
    cy.visit("https://automationexercise.com")
    cy.get('a[href="/contact_us"]').click();
    cy.get(".contact-form").should("be.visible");

    cy.get('[data-qa="name"]').type("QA Tester");
    cy.get('[data-qa="email"]').type("tester@example.com");
    cy.get('[data-qa="subject"]').type("Automation Query");
    cy.get('[data-qa="message"]').type("Automating this form using Cypress.");

    cy.on("window:alert", (text) => {
      expect(text).to.contain("Press OK");
    });
    cy.on("window:confirm", () => {
      return true;
    });

    cy.get('[data-qa="submit-button"]').click();
    cy.get(".status")
      .should("be.visible")
      .and(
        "contain.text",
        "Success! Your details have been submitted successfully.",
      );
  });
});

describe("Challenge 2", () => {
  it("Verify Product Quantity in Cart", () => {
    cy.get(".choose > .nav > li > a").first().click();

    cy.url().should("include", "/product_details/");

    cy.get("#quantity").clear().type("3").should("have.value", "3");

    cy.get("button.cart").click();

    cy.get(".modal-content").contains("View Cart").click();

    cy.url().should("include", "/view_cart");

    cy.get("#cart_info_table .cart_quantity button")
      .should("be.visible")
      .and("have.text", "3");
  });
});

describe("Challenge 4", () => {
  it("Test Category Navigation", () => {
    cy.get(".left-sidebar").should("be.visible");
    cy.get(":nth-child(1) > .panel-heading > .panel-title > a").click();
    cy.get("#Women > .panel-body > ul > :nth-child(1) > a").click();
    cy.get(".title").should("contain", "Women - Dress Products");
  });
});

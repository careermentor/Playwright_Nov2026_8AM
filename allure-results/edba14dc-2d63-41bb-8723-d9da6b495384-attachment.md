# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\loginscenario_alluser.spec.js >> login with valid credentials 2
- Location: tests\smoke\loginscenario_alluser.spec.js:7:1

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=f2e3]:
  - generic [ref=f2e4]: Swag Labs
  - main [ref=f2e5]:
    - form "Login" [ref=f2e9]:
      - textbox "Username" [ref=f2e11]
      - textbox "Password" [ref=f2e13]
      - button "Login" [ref=f2e15] [cursor=pointer]
    - generic [ref=f2e17]:
      - generic [ref=f2e18]:
        - heading "Accepted usernames are:" [level=4] [ref=f2e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=f2e20]:
        - heading "Password for all users:" [level=4] [ref=f2e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | export class LoginPage
  2  | {
  3  |     constructor(page)
  4  |     {
  5  |         this.page=page;
  6  |         this.username_textfield = page.locator("#user-name");
  7  |         this.password_textfield = page.locator("#password");
  8  |         this.login_button = page.locator("#login-button");
  9  |     }
  10 | 
  11 |     async loginToApplication(username, password)
  12 |     {
> 13 |        await this.username_textfield.fill(username);
     |                                      ^ Error: locator.fill: value: expected string, got undefined
  14 |        await this.password_textfield.fill(password);
  15 |        await this.login_button.click();
  16 |     }
  17 | 
  18 | }
```
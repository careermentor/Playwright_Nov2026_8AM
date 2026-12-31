# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\loginscenario.spec.js >> login with valid credentials
- Location: tests\smoke\loginscenario.spec.js:3:1

# Error details

```
ReferenceError: LoginPage is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'; 
  2  | 
  3  | test('login with valid credentials', async ({ page }) => 
  4  | {
  5  |    await page.goto("https://www.saucedemo.com/");
  6  | 
> 7  |     const login = new LoginPage(page);
     |                   ^ ReferenceError: LoginPage is not defined
  8  | 
  9  |     await login.loginToApplication("standard_user","secret_sauce");
  10 | 
  11 | 
  12 | });
  13 | 
  14 | test('login with locked out credentials', async ({ page }) => 
  15 | {
  16 |    await page.goto("https://www.saucedemo.com/");
  17 | 
  18 |     const login = new LoginPage(page);
  19 | 
  20 |     await login.loginToApplication("locked_out_user","secret_sauce");
  21 | 
  22 | 
  23 | });
```
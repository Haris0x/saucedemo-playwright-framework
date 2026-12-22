# SauceDemo test cases

87 test cases for the six saucedemo users: standard 40, locked out 6, problem 13, performance 8, error 9, visual 11.

Expected results come from the site's public code, read on 2026-12-22.

## Where the site differs from the brief

| Brief says | Site actually does |
|---|---|
| `performance_glitch_user` is slow on login, page transitions and state updates | Only the Products page is slow: a fixed 5-second freeze each time it is drawn (login, refresh, sort, return to Products). Cart, details and checkout are normal. |
| `problem_user` cannot add/remove specific items | On Products, Bolt T-Shirt, Red T-Shirt and Fleece Jacket cannot be added. Backpack, Bike Light and Onesie can be added but not removed there. Removing on the Cart page works. |
| `problem_user` Last Name overwrites First Name | Correct, and Last Name stays empty, so checkout cannot be completed through the form. |
| `error_user` fails on add, sort and checkout | Correct. Also, the product description is missing on the details page, and Last Name is not validated. |
| `visual_user` has distorted prices | Prices on Products are random on every draw. Details, cart and checkout prices are correct. |

## Conventions for every table

- **Password (PW):** `secret_sauce`. The tests read it from `.env`.
- **Clean start:** use a new private window for every case. The cart is kept in browser storage and would otherwise carry over between users.
- **Signed-in start:** outside the Login module, step 1 begins on the Products page, signed in as the row's user.
- **Checkout data (CD):** First Name `Test`, Last Name `Buyer`, Zip `12345`.
- **[Works]** checks correct function. **[Bug]** passes when the persona's intended defect is present.
- **[Defect]** is a real fault found with the normal user. The expected result states the correct behaviour, and the site currently fails it.

## Test cases

### 1. standard_user

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_STD_01 | `standard_user` | Login | Valid login | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `standard_user` / PW | [Works] `/inventory.html` opens with the title "Products" | High |
| TC_STD_02 | `standard_user` | Login | Wrong password rejected | 1. Open the login page<br>2. Enter the username<br>3. Enter the wrong password<br>4. Click Login | `standard_user` / `wrong_pass` | [Works] Error: "Epic sadface: Username and password do not match any user in this service" | High |
| TC_STD_03 | `standard_user` | Login | Username required | 1. Open the login page<br>2. Click Login | None | [Works] Error: "Epic sadface: Username is required" | Medium |
| TC_STD_04 | `standard_user` | Login | Password required | 1. Open the login page<br>2. Enter the username<br>3. Click Login | `standard_user` / empty | [Works] Error: "Epic sadface: Password is required" | Medium |
| TC_STD_05 | `standard_user` | Login | Products blocked when signed out | 1. Open `/inventory.html` without signing in | None | [Works] Login page shows "Epic sadface: You can only access '/inventory.html' when you are logged in." | High |
| TC_STD_06 | `standard_user` | Login | Session survives a refresh | 1. Refresh the Products page | `standard_user` / PW | [Works] Products page is shown again without a login | Medium |
| TC_STD_07 | `standard_user` | Login | Logout ends the session | 1. Open the menu<br>2. Click Logout<br>3. Open `/inventory.html` | `standard_user` / PW | [Works] Login page is shown after steps 2 and 3 | High |
| TC_STD_08 | `standard_user` | Inventory | Six products, each with its own image | 1. Count the products<br>2. Compare the product images | `standard_user` / PW | [Works] Six products; six different images; all load | High |
| TC_STD_09 | `standard_user` | Inventory | Sort A to Z | 1. Select "Name (Z to A)"<br>2. Select "Name (A to Z)" | `standard_user` / PW | [Works] Names are in ascending order; Backpack is first | Medium |
| TC_STD_10 | `standard_user` | Inventory | Sort Z to A | 1. Select "Name (Z to A)" | `standard_user` / PW | [Works] Names are in descending order; Red T-Shirt is first | Medium |
| TC_STD_11 | `standard_user` | Inventory | Sort price low to high | 1. Select "Price (low to high)" | `standard_user` / PW | [Works] Prices ascend from $7.99 to $49.99 | Medium |
| TC_STD_12 | `standard_user` | Inventory | Sort price high to low | 1. Select "Price (high to low)" | `standard_user` / PW | [Works] Prices descend from $49.99 to $7.99 | Medium |
| TC_STD_13 | `standard_user` | Inventory | Details match the list | 1. Click the Backpack name<br>2. Read the name, price and description<br>3. Click Back to products | `standard_user` / PW | [Works] Details show Sauce Labs Backpack at $29.99 with a description; step 3 returns to Products | High |
| TC_STD_14 | `standard_user` | Cart | Add from the details page | 1. Click the Backpack name<br>2. Click Add to cart<br>3. Open the cart | `standard_user` / PW | [Works] Badge shows 1; cart lists the Backpack | Medium |
| TC_STD_15 | `standard_user` | Cart | Badge follows add and remove | 1. Add the Backpack<br>2. Add the Bike Light<br>3. Remove the Backpack on Products | `standard_user` / PW | [Works] Badge shows 1, then 2, then 1 | High |
| TC_STD_16 | `standard_user` | Cart | Remove on the Cart page | 1. Add the Backpack<br>2. Open the cart<br>3. Click Remove | `standard_user` / PW | [Works] Cart is empty and the badge disappears | High |
| TC_STD_17 | `standard_user` | Cart | Continue Shopping keeps the cart | 1. Add the Backpack<br>2. Open the cart<br>3. Click Continue Shopping | `standard_user` / PW | [Works] Products page opens; badge still shows 1 | Medium |
| TC_STD_18 | `standard_user` | Cart | Cart survives a refresh | 1. Add the Backpack<br>2. Open the cart<br>3. Refresh the page | `standard_user` / PW | [Works] Backpack is still listed; badge shows 1 | Medium |
| TC_STD_19 | `standard_user` | Checkout | First Name required | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the Last Name<br>5. Enter the Zip<br>6. Click Continue | CD without First Name | [Works] "Error: First Name is required" | Medium |
| TC_STD_20 | `standard_user` | Checkout | Last Name required | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Zip<br>6. Click Continue | CD without Last Name | [Works] "Error: Last Name is required" | Medium |
| TC_STD_21 | `standard_user` | Checkout | Zip required | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Click Continue | CD without Zip | [Works] "Error: Postal Code is required" | Medium |
| TC_STD_22 | `standard_user` | Checkout | Overview items and totals | 1. Add the Backpack<br>2. Add the Bike Light<br>3. Open the cart<br>4. Click Checkout<br>5. Enter the First Name<br>6. Enter the Last Name<br>7. Enter the Zip<br>8. Click Continue | CD | [Works] Both items listed; item total $39.98, tax (8%) $3.20, total $43.18 | High |
| TC_STD_23 | `standard_user` | Checkout | Complete an order | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue<br>8. Click Finish | CD | [Works] "Thank you for your order!" is shown and the cart badge disappears | High |
| TC_STD_24 | `standard_user` | Checkout | Cancel on the information page | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Click Cancel | `standard_user` / PW | [Works] Cart page opens with the Backpack still listed | Medium |
| TC_STD_25 | `standard_user` | Checkout | Cancel on the overview | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue<br>8. Click Cancel | CD | [Works] Products page opens; badge still shows 1 | Low |
| TC_STD_26 | `standard_user` | Checkout | Checkout cannot start with an empty cart | 1. Open the cart without adding anything<br>2. Click Checkout | Empty cart | [Defect] Should be blocked on the Cart page. Actual: the information page opens | High |
| TC_STD_27 | `standard_user` | Checkout | An empty order cannot be completed | 1. Open the cart without adding anything<br>2. Click Checkout<br>3. Enter the First Name<br>4. Enter the Last Name<br>5. Enter the Zip<br>6. Click Continue<br>7. Click Finish | CD, empty cart | [Defect] No order should be placed. Actual: a $0.00 order is confirmed | High |
| TC_STD_28 | `standard_user` | Checkout | Valid name formats are accepted (run for each) | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue | `Anne-Marie` / `O'Brien`; `José` / `Muñoz`; Zip `12345` | [Works] Overview opens | Medium |
| TC_STD_29 | `standard_user` | Checkout | Invalid First Name is rejected (run for each) | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the invalid First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue | First Name: `12345`; `@#$%`; spaces only | [Defect] An error should be shown. Actual: the overview opens | Medium |
| TC_STD_30 | `standard_user` | Checkout | Invalid Last Name is rejected (run for each) | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the invalid Last Name<br>6. Enter the Zip<br>7. Click Continue | Last Name: `12345`; `@#$%`; spaces only | [Defect] An error should be shown. Actual: the overview opens | Medium |
| TC_STD_31 | `standard_user` | Checkout | Valid postal codes are accepted (run for each) | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the postal code<br>7. Click Continue | `12345`; `12345-6789`; `SW1A 1AA` | [Works] Overview opens | Medium |
| TC_STD_32 | `standard_user` | Checkout | Invalid postal code is rejected (run for each) | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the invalid postal code<br>7. Click Continue | `@#$%`; spaces only | [Defect] An error should be shown. Actual: the overview opens | Medium |
| TC_STD_33 | `standard_user` | Login | Session is set to last 10 minutes | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Read the expiry time of the `session-username` cookie | `standard_user` / PW | [Works] Cookie expires 10 minutes after login | Medium |
| TC_STD_34 | `standard_user` | Login | Expired session returns to login | 1. Let the session expire<br>2. Refresh the Products page | `standard_user` / PW | [Works] Login page shows "Epic sadface: You can only access '/inventory.html' when you are logged in." | High |
| TC_STD_35 | `standard_user` | Checkout | Session expires during checkout | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Let the session expire<br>8. Click Continue | CD | [Works] Login page shows the same message for `/checkout-step-two.html` | Medium |
| TC_STD_36 | `standard_user` | Login | Wrong username rejected | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `unknown_user` / PW | [Works] Error: "Epic sadface: Username and password do not match any user in this service" | High |
| TC_STD_37 | `standard_user` | Login | Wrong username and password rejected | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `unknown_user` / `wrong_pass` | [Works] Error: "Epic sadface: Username and password do not match any user in this service" | High |
| TC_STD_38 | `standard_user` | Login | Password without a username rejected | 1. Open the login page<br>2. Enter the password<br>3. Click Login | empty / PW | [Works] Error: "Epic sadface: Username is required" | Medium |
| TC_STD_39 | `standard_user` | Login | Username in the wrong case rejected | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `STANDARD_USER` / PW | [Works] Error: "Epic sadface: Username and password do not match any user in this service" | Medium |
| TC_STD_40 | `standard_user` | Login | Username with a space rejected (run for a space before and after) | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `standard_user` with a space before or after it / PW | [Works] Error: "Epic sadface: Username and password do not match any user in this service" | Low |

**Notes on cases 26 to 35**

- The site publishes no format rules, so the name and postal code rules here are ours: names need at least one letter and no digits or symbols other than hyphens, apostrophes and spaces; postal codes may contain letters, digits, spaces and hyphens.
- **Letting the session expire:** by hand, wait 10 minutes. In automation, delete the session cookie, which leaves the browser in the same state without a wait. TC_STD_33 checks the 10-minute limit itself.

### 2. locked_out_user

This user can never sign in, so the catalog, cart and checkout cases check that each area stays blocked.

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_LCK_01 | `locked_out_user` | Login | Login is blocked | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `locked_out_user` / PW | [Works] Stays on login; error: "Epic sadface: Sorry, this user has been locked out." | High |
| TC_LCK_02 | `locked_out_user` | Login | Wrong password does not reveal the lock | 1. Open the login page<br>2. Enter the username<br>3. Enter the wrong password<br>4. Click Login | `locked_out_user` / `wrong_pass` | [Works] The "do not match" error is shown, not the locked-out one | Medium |
| TC_LCK_03 | `locked_out_user` | Login | Error can be dismissed | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Click the X on the error | `locked_out_user` / PW | [Works] Error disappears; user is still on the login page | Low |
| TC_LCK_04 | `locked_out_user` | Inventory | Products stays blocked | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Open `/inventory.html` | `locked_out_user` / PW | [Works] Returned to login with "You can only access '/inventory.html' when you are logged in." | High |
| TC_LCK_05 | `locked_out_user` | Cart | Cart stays blocked | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Open `/cart.html` | `locked_out_user` / PW | [Works] Returned to login with the same message for `/cart.html` | Medium |
| TC_LCK_06 | `locked_out_user` | Checkout | Checkout stays blocked | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Open `/checkout-step-one.html` | `locked_out_user` / PW | [Works] Returned to login with the same message for `/checkout-step-one.html` | Medium |

### 3. problem_user

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_PRB_01 | `problem_user` | Login | Login and session work | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Refresh the page | `problem_user` / PW | [Works] Products page is shown after steps 4 and 5 | High |
| TC_PRB_02 | `problem_user` | Inventory | Every product has the same image | 1. Compare the six product images | `problem_user` / PW | [Bug] All six use the same `sl-404` dog image | High |
| TC_PRB_03 | `problem_user` | Inventory | Sorting does nothing (run for Z–A, low–high, high–low) | 1. Note the product order<br>2. Select the sort option | `problem_user` / PW | [Bug] Order does not change and the dropdown stays on "Name (A to Z)" | High |
| TC_PRB_04 | `problem_user` | Inventory | Product link opens the wrong product | 1. Click the Backpack name | `problem_user` / PW | [Bug] Details show Sauce Labs Fleece Jacket | High |
| TC_PRB_05 | `problem_user` | Inventory | Fleece Jacket link opens a missing product | 1. Click the Fleece Jacket name | `problem_user` / PW | [Bug] Details show "ITEM NOT FOUND" and the price "$√-1" | Medium |
| TC_PRB_06 | `problem_user` | Cart | Some items cannot be added (run for Bolt T-Shirt, Red T-Shirt, Fleece Jacket) | 1. Click Add to cart on the item | `problem_user` / PW | [Bug] Button stays "Add to cart"; no badge appears | High |
| TC_PRB_07 | `problem_user` | Cart | Items cannot be removed on Products (run for Backpack, Bike Light, Onesie) | 1. Click Add to cart on the item<br>2. Click Remove on the item | `problem_user` / PW | [Bug] Item is added, but Remove does nothing; badge stays 1 | High |
| TC_PRB_08 | `problem_user` | Cart | Remove works on the Cart page | 1. Add the Backpack<br>2. Open the cart<br>3. Click Remove | `problem_user` / PW | [Works] Cart is empty and the badge disappears | Medium |
| TC_PRB_09 | `problem_user` | Cart | Continue Shopping works | 1. Add the Backpack<br>2. Open the cart<br>3. Click Continue Shopping | `problem_user` / PW | [Works] Products page opens; badge shows 1 | Low |
| TC_PRB_10 | `problem_user` | Checkout | Last Name overwrites First Name | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name | CD | [Bug] First Name changes to the text entered as Last Name (only its last letter when typed by hand); Last Name stays empty | High |
| TC_PRB_11 | `problem_user` | Checkout | Checkout cannot be completed | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue | CD | [Bug] "Error: Last Name is required"; the overview does not open | High |
| TC_PRB_12 | `problem_user` | Checkout | Overview total is doubled | 1. Add the Backpack<br>2. Open `/checkout-step-two.html` directly | `problem_user` / PW | [Bug] Item total is $59.98 for one $29.99 item; tax $4.80, total $64.78 | Medium |
| TC_PRB_13 | `problem_user` | Checkout | Cart is not cleared after an order | 1. Add the Backpack<br>2. Open `/checkout-step-two.html` directly<br>3. Click Finish | `problem_user` / PW | [Bug] Confirmation is shown, but the badge still shows 1 | Medium |

### 4. performance_glitch_user

Timing runs from the click until the target page's content is visible. "Slow" means at least 5 seconds; "normal" means under 5 seconds.

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_PRF_01 | `performance_glitch_user` | UI/Performance | Login is slow but succeeds | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Start the timer<br>5. Click Login<br>6. Stop the timer when products appear | `performance_glitch_user` / PW | [Bug] Products page opens in at least 5 seconds | High |
| TC_PRF_02 | `performance_glitch_user` | UI/Performance | Refresh is slow and keeps the session | 1. Start the timer<br>2. Refresh the page<br>3. Stop the timer when products appear | `performance_glitch_user` / PW | [Bug] Takes at least 5 seconds; user is still signed in | Medium |
| TC_PRF_03 | `performance_glitch_user` | Inventory | Sorting is slow but correct (run for Z–A, low–high, high–low) | 1. Start the timer<br>2. Select the sort option<br>3. Stop the timer when the order changes | `performance_glitch_user` / PW | [Bug] Takes at least 5 seconds; the resulting order is correct | High |
| TC_PRF_04 | `performance_glitch_user` | Inventory | Details open normally, going back is slow | 1. Click the Backpack name<br>2. Read the name and price<br>3. Start the timer<br>4. Click Back to products<br>5. Stop the timer when products appear | `performance_glitch_user` / PW | [Bug] Details are correct and open in under 5 seconds; going back takes at least 5 seconds | Medium |
| TC_PRF_05 | `performance_glitch_user` | Inventory | Images are correct | 1. Compare the six product images | `performance_glitch_user` / PW | [Works] Six different images; all load | Low |
| TC_PRF_06 | `performance_glitch_user` | Cart | Add and remove are not delayed | 1. Add the Backpack<br>2. Add the Bike Light<br>3. Remove the Backpack | `performance_glitch_user` / PW | [Works] Badge shows 1, 2, 1; each update takes under 5 seconds | Medium |
| TC_PRF_07 | `performance_glitch_user` | Cart | Continue Shopping is slow | 1. Add the Backpack<br>2. Open the cart<br>3. Start the timer<br>4. Click Continue Shopping<br>5. Stop the timer when products appear | `performance_glitch_user` / PW | [Bug] Takes at least 5 seconds; badge still shows 1 | Medium |
| TC_PRF_08 | `performance_glitch_user` | Checkout | Order completes at normal speed | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue<br>8. Read the totals<br>9. Click Finish | CD | [Works] Totals are $29.99, $2.40 and $32.39; confirmation is shown; each page opens in under 5 seconds | High |

### 5. error_user

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_ERR_01 | `error_user` | Login | Login works and images are correct | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login<br>5. Compare the six product images | `error_user` / PW | [Works] Products page opens with six different images | High |
| TC_ERR_02 | `error_user` | Inventory | Sorting shows an error (run for Z–A, low–high, high–low) | 1. Note the product order<br>2. Select the sort option<br>3. Read the alert<br>4. Accept the alert | `error_user` / PW | [Bug] Alert: "Sorting is broken! This error has been reported to Backtrace."; order does not change | High |
| TC_ERR_03 | `error_user` | Inventory | Description is missing | 1. Click the Backpack name<br>2. Read the name and price<br>3. Read the description | `error_user` / PW | [Bug] Name and price are correct; the description is missing | Medium |
| TC_ERR_04 | `error_user` | Cart | Some items fail to add (run for Bolt T-Shirt, Red T-Shirt, Fleece Jacket) | 1. Open the browser console<br>2. Click Add to cart on the item | `error_user` / PW | [Bug] Console error "Failed to add item to the cart."; no badge appears | High |
| TC_ERR_05 | `error_user` | Cart | Items fail to remove on Products (run for Backpack, Bike Light, Onesie) | 1. Open the browser console<br>2. Click Add to cart on the item<br>3. Click Remove on the item | `error_user` / PW | [Bug] Console error "Failed to remove item from cart."; badge stays 1 | High |
| TC_ERR_06 | `error_user` | Cart | Cart page works | 1. Add the Backpack<br>2. Open the cart<br>3. Click Continue Shopping<br>4. Open the cart<br>5. Click Remove | `error_user` / PW | [Works] Step 3 returns to Products with badge 1; step 5 empties the cart | Medium |
| TC_ERR_07 | `error_user` | Checkout | Last Name cannot be filled in | 1. Open the browser console<br>2. Add the Backpack<br>3. Open the cart<br>4. Click Checkout<br>5. Enter the Last Name | CD | [Bug] Field stays empty and a TypeError appears in the console | High |
| TC_ERR_08 | `error_user` | Checkout | Missing Last Name is accepted | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Zip<br>6. Click Continue<br>7. Read the totals | CD without Last Name | [Bug] Overview opens with no Last Name error; totals are correct ($29.99, $2.40, $32.39) | High |
| TC_ERR_09 | `error_user` | Checkout | Finish does nothing | 1. Open the browser console<br>2. Add the Backpack<br>3. Open the cart<br>4. Click Checkout<br>5. Enter the First Name<br>6. Enter the Zip<br>7. Click Continue<br>8. Click Finish | CD without Last Name | [Bug] Stays on the overview; TypeError in the console; badge still shows 1 | High |

### 6. visual_user

Positions are compared with `standard_user` at 1280 × 720.

| Test Case ID | User Type | Module / Feature | Test Scenario / Title | Test Steps | Test Data | Expected Result | Priority |
|---|---|---|---|---|---|---|---|
| TC_VIS_01 | `visual_user` | Login | Login works | 1. Open the login page<br>2. Enter the username<br>3. Enter the password<br>4. Click Login | `visual_user` / PW | [Works] Products page opens | High |
| TC_VIS_02 | `visual_user` | UI/Performance | First product has the wrong image | 1. Look at the first product's image<br>2. Compare it with the other five | `visual_user` / PW | [Bug] First product uses the `sl-404` dog image; the others are correct | High |
| TC_VIS_03 | `visual_user` | UI/Performance | Two product names are misaligned | 1. Check the text alignment of all six names | `visual_user` / PW | [Bug] Third and fourth names are right-aligned; the others are left-aligned | Medium |
| TC_VIS_04 | `visual_user` | UI/Performance | Last product's button is misplaced | 1. Compare the sixth product's button position with the others | `visual_user` / PW | [Bug] Button sticks out about 20px past the right edge of its product card | High |
| TC_VIS_05 | `visual_user` | UI/Performance | Menu icon is tilted | 1. Look at the menu icon | `visual_user` / PW | [Bug] Icon is rotated by 3 degrees | Low |
| TC_VIS_06 | `visual_user` | UI/Performance | Cart icon is misplaced | 1. Look at the cart icon's position in the header | `visual_user` / PW | [Bug] Icon sits lower and further left than for `standard_user`, and is tilted | High |
| TC_VIS_07 | `visual_user` | UI/Performance | Checkout button is misplaced | 1. Add the Backpack<br>2. Open the cart<br>3. Look at the Checkout button's position | `visual_user` / PW | [Bug] Button is in the top-right corner, not in the cart footer | High |
| TC_VIS_08 | `visual_user` | Inventory | List prices are random | 1. Note the six prices<br>2. Refresh the page<br>3. Note the prices again<br>4. Click the Backpack name | `visual_user` / PW | [Bug] Prices change after the refresh; the details page shows the correct $29.99 | High |
| TC_VIS_09 | `visual_user` | Inventory | Sort by name works | 1. Select "Name (Z to A)" | `visual_user` / PW | [Works] Names are in descending order | Medium |
| TC_VIS_10 | `visual_user` | Cart | Cart functions work | 1. Add the Backpack<br>2. Add the Bike Light<br>3. Open the cart<br>4. Remove the Backpack<br>5. Click Continue Shopping | `visual_user` / PW | [Works] Badge shows 1, 2, then 1; Products page opens | Medium |
| TC_VIS_11 | `visual_user` | Checkout | Order completes with correct totals | 1. Add the Backpack<br>2. Open the cart<br>3. Click Checkout<br>4. Enter the First Name<br>5. Enter the Last Name<br>6. Enter the Zip<br>7. Click Continue<br>8. Read the totals<br>9. Click Finish | CD | [Works] Totals are $29.99, $2.40 and $32.39; confirmation is shown | High |

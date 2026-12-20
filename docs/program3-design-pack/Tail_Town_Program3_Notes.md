# Tail Town — Program 3 Design Notes

**Course:** BCG502 Software Engineering and Agile Methodologies Laboratory  
**Program:** 3 — Software Design with Scrum and Jira  
**Project:** Tail Town — full-stack pet supplies e-commerce website  
**Tools:** diagrams.net (draw.io), Jira Software Cloud

## Aim
To design Tail Town using structured analysis and design (DFD and structure chart), analyse cohesion and coupling, and manage the design work in Jira.

## Brief theory
A Data Flow Diagram (DFD) models how information enters a system, is processed, is stored and leaves the system. The context diagram (Level 0) shows the system as one process and its external entity; Level 1 decomposes it into major internal processes and data stores. A structure chart decomposes the system into modules using transform analysis and identifies afferent/input, central-transform and efferent/output branches. A good design aims for high cohesion within each module and low coupling between modules. Detailed design records data structures and algorithms for individual modules.

## Data-flow notes
- External entity: Customer (browser).
- Processes: Manage Products; Manage Shopping Cart; Checkout & Orders; Submit Contact Form.
- Data stores named in the SRS: Products, Customers, Orders, Order_Items, Contact_Messages.
- The UI communicates with a Node.js backend; the backend accesses MySQL.
- The DFD repeats the Customer symbol to reduce crossing arrows. Those symbols represent the same external entity.

## Database design caution
The ER diagram is a **logical design proposal** based on the five table names in the SRS. Before treating the field names or primary/foreign key constraints as final, compare them with the real `tail_town_db` schema. Do not claim that candidate columns were verified unless you actually checked them in MySQL Workbench.

## Cohesion and coupling table
| Module | Cohesion type | Coupling type | Improvement made |
|---|---|---|---|
| Product service | Functional | Data coupling | Keep browse, search and category filtering together; pass structured product records to the UI. |
| Shopping cart service | Functional | Data coupling | Keep add/remove/update/total operations together; avoid direct SQL access from presentation code. |
| Checkout/order service | Functional | Data coupling | Coordinate checkout validation and order creation via explicit customer, cart and payment data. |
| Product repository | Functional | Data coupling | Encapsulate product queries and return product records instead of exposing database details. |
| Order repository | Functional | Data coupling | Persist order header and line items using a transaction; return a clear success/error result. |
| Contact service | Functional | Data coupling | Separate message validation from storage; pass a contact-message structure to the repository. |
| UI/presentation | Functional | Data coupling | Collect user input and display responses; do not let UI components construct SQL queries. |

These are intended classifications for the proposed modular design, not results from a static-analysis measurement. The manual's design target is high cohesion and low coupling.

## Detailed design: Module 1 — Calculate cart total
**Data structure:** `CartItem(productId, title, unitPrice, quantity)`.

```text
FUNCTION calculateCartTotal(items)
    IF items is empty THEN
        RETURN Success(total = 0)
    END IF

    total = 0
    FOR EACH item IN items DO
        IF item is missing OR item.unitPrice is invalid OR item.unitPrice < 0 THEN
            RETURN Error("Invalid cart item or price")
        END IF
        IF item.quantity is not an integer OR item.quantity <= 0 THEN
            RETURN Error("Quantity must be a positive integer")
        END IF
        lineTotal = item.unitPrice * item.quantity
        total = total + lineTotal
    END FOR

    RETURN Success(total = total)
END FUNCTION
```

## Detailed design: Module 2 — Submit checkout order
**Data structures:** `CustomerInput`, `CartItem`, and `OrderRequest(customerInput, cartItems, paymentMethod)`.

```text
FUNCTION submitOrder(customerInput, cartItems, paymentMethod)
    IF required customer fields are invalid THEN
        RETURN Error("Check required customer details")
    END IF
    IF cartItems is empty THEN
        RETURN Error("Cart is empty")
    END IF
    IF paymentMethod is not "UPI" AND paymentMethod is not "COD" THEN
        RETURN Error("Unsupported payment method")
    END IF
    IF any cart item has an invalid product identifier or quantity THEN
        RETURN Error("Invalid cart item")
    END IF

    BEGIN DATABASE TRANSACTION
    TRY
        customerId = find or create customer from validated input
        orderId = insert order header(customerId, paymentMethod, total, timestamp)
        FOR EACH item IN cartItems DO
            insert order item(orderId, item.productId, item.quantity, item.unitPrice)
        END FOR
        COMMIT TRANSACTION
        CLEAR CART only after successful commit
        RETURN Success(orderId, total, paymentMethod)
    CATCH database error
        ROLLBACK TRANSACTION
        KEEP CART unchanged
        RETURN Error("Order could not be saved; try again")
    END TRY
END FUNCTION
```

The pseudocode documents order persistence and payment-method selection. It does not assert that live UPI gateway processing is implemented. Confirm the actual schema's columns before implementing the proposed writes.

## Jira tracking per the manual
Reuse the design Story and its subtasks already created in the Tail Town project; do not create duplicate issues merely to hold the diagrams. Suggested mapping:
- DFD (context and Level 1): attach to TAIL-31.
- Structure chart: attach to TAIL-32.
- Database relationship diagram: attach to TAIL-33.
- UI wireframes: attach to TAIL-34.
- Cohesion/coupling table: keep in the record book and/or attach to TAIL-35.
- Two pseudocode modules: keep in the record book and/or attach to TAIL-36.

After genuinely completing and reviewing each deliverable, move the corresponding Jira issue through the board's workflow and record the actual statuses. Record a sprint result only after that sprint is run and completed.

## Observation checklist
1. Context diagram (Level 0).
2. Level 1 DFD with entity, processes, stores and labelled data flows.
3. Structure chart with afferent, central-transform and efferent branches marked.
4. Cohesion/coupling table and improvement made.
5. Data structures and pseudocode for two modules.
6. Jira issue keys and actual statuses; screenshots of the design story, its sub-tasks, attached diagrams and board.

## Result template
Tail Town was modelled using a context diagram and Level 1 DFD. A structure chart was prepared using transform analysis, the modules were reviewed for cohesion and coupling, and detailed pseudocode was prepared for two modules. Design work was recorded in Jira. Amend this statement to reflect the work actually completed.

## Viva questions with brief answers
1. **What are the DFD symbols?** External entity, process, data store and data flow.
2. **Context diagram vs Level 1 DFD?** Context shows the whole system as one process and external interactions; Level 1 decomposes it into major processes and data stores.
3. **What is transform analysis?** A structured-design technique that transforms DFD processes into a module hierarchy, identifying input, central processing and output functions.
4. **Name cohesion types from weakest to strongest.** Coincidental, logical, temporal, procedural, communicational, sequential and functional cohesion.
5. **Why low coupling?** A change in one module is less likely to require changes to other modules, improving maintainability and testability.

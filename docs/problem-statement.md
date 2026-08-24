# PickAssist AI — Problem Statement & Operational Context

## Executive Summary
In high-velocity e-commerce fulfillment centres (such as Amazon-style warehouses), operators encounter picking exceptions during shift execution, including:
- Missing items in expected shelf locations
- Quantity mismatches (e.g., system expects 3, physical bin contains 2)
- Wrong items or bin contamination
- Unreadable or smudged barcode labels
- Damaged product packaging
- Shelf location access issues

## Current Challenges
When exceptions occur, operators traditionally pause picking to manually check inventory records, search physical paper/digital SOPs, or call an area supervisor. This creates fulfillment delays, increases average pick cycle time, and risks miscounts.

## Proposed AI Solution
PickAssist AI is an **evidence-grounded LLM Agent** designed to assist pick-centre operators. It uses deterministic tools to query WMS ledgers, audit trails, and SOP knowledge bases, presenting observed facts and proposing exactly ONE next action behind an explicit **Human-in-the-Loop (`interrupt()`) Action Boundary**.

## Amazon Disclaimer
This prototype is an independent proposed design for an Amazon-style pick-centre workflow. It does not claim visibility into, or reproduce, Amazon’s proprietary internal systems, processes, data, or production AI architecture. Any warehouse data shown in the prototype is synthetic/demo data unless explicitly identified otherwise.

# BiltyBook

Turns a photo of a transport bilty into a verified trip and payment record.

## Why I'm building this
My father runs a transport business with 14 trucks. Every trip comes with a handwritten bilty, and someone has to type it into Excel. This usually piles up for a month or two, and then one full sitting goes into catching up. Meanwhile it's hard to tell which payments are still pending.

I want to make this simple: upload a photo of the bilty, check the details, and save.

## Who it's for
Small transporters like my father, who use their own paper bilty books and don't want complicated software.

## Version 1
- Upload one bilty photo at a time
- AI (Gemini API) reads the details
- Check and correct them before saving
- Save the trip record
- Mark its payment as pending or received

## Later
Bulk upload, truck and driver directory, driver salaries, FASTag records, trip and location tracking, and Excel export.

## Tech stack
Next.js, Tailwind CSS, Express.js, PostgreSQL (Supabase), Supabase Auth, Gemini API, Vercel and Render

## Setup
Coming soon.

## Where it stands
Week 1: the project is set up. Features are yet to be built.

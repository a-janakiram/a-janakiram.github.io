# Janakiram — Full-Stack Software Engineer

[View my portfolio](https://a-janakiram.github.io/) · [LinkedIn](https://linkedin.com/in/a-janakiram) · [Email me](mailto:janakiram.dev.aj@gmail.com)

I'm a full-stack software engineer based in Chennai, India. I build web applications for people who work with product catalogues, payments, and company assets. A question I often ask is: **What happens to someone's work if the connection drops halfway through?**

I started in industrial engineering and worked in customer operations at Amazon before moving into software development. Today, I'm a Senior Software Engineer at EBM-Papst India, building enterprise applications and cloud services.

## Results at a glance

| Project | What changed |
| --- | --- |
| Product catalogue exports | **3×** as many product rows per PDF, from 100 to 300 |
| Employee asset tracking | **About 80% less** manual work |
| Payment operations | **45% less** manual processing time and **30% better** data accuracy |

## Selected work

### Resumable PDF exports · EBM-Papst

Large catalogue exports used to time out. I moved PDF generation into background jobs and gave users a way to see whether an export is queued, running, waiting for them to sign in, or ready to download.

Users can reload the page without losing progress. If they request the same export again, the application reuses the finished PDF. I limited processing to three simultaneous exports to keep the workload predictable.

### Product selection and asset tracking · EBM-Papst

- **Product calculations:** I grouped calculations into batches so one failed product doesn't stop the rest. Results stay in the original order, and the application distinguishes a service outage from a search with no matches.
- **Replacement finder:** I built a tool that helps marketing teams worldwide use existing catalogue data to find suitable replacement products.
- **Asset tracking:** I brought employee equipment records into one online tool, replacing much of the manual tracking process.

### Payments and banking

As a frontend developer at **Surfboard Payments**, I built an internal dashboard for payment processing and automated customer verification checks. I also cut the amount of data exchanged with the API by **50%**.

As a software consultant at **Intellect Design Arena**, I delivered web banking features for Emirates National Bank. I worked with stakeholders to clarify each request, then took it through development, testing, approval, and integration.

### Plotza · Client project

I built a property listing platform where visitors can browse plots and contact the right person about a listing. The client's team manages listings and users independently. I maintain the application, database, and hosting.

## How I work

I use **Angular and TypeScript** for enterprise applications and **React and Express.js** for projects like Plotza. For catalogue exports, I used **AWS Lambda** to process jobs, **DynamoDB** to track progress, and **S3** to store finished PDFs.

I use GitHub Copilot to explore ideas, draft prototypes, and refactor code. I review the changes and test the cases people are likely to run into, such as an expired session during a long export or a single failed calculation in a large batch.

## Get in touch

If you're working on a product that involves complex workflows, I'd be happy to hear about the problem you're solving.

[Email](mailto:janakiram.dev.aj@gmail.com) · [LinkedIn](https://linkedin.com/in/a-janakiram) · [GitHub](https://github.com/a-janakiram)

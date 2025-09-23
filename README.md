---

# 🛒 E-commerce Application on Google Cloud

This repository contains the source code for a simple e-commerce application with a **Node.js backend** and a **frontend**, deployed on **Google Cloud**. The architecture leverages modern cloud services for a scalable and maintainable solution.

---

## 🏗 Architecture

| Component              | Description                                                         |
| ---------------------- | ------------------------------------------------------------------- |
| **Frontend**           | Containerized React app deployed on **Cloud Run**                   |
| **Backend**            | Node.js/Express API deployed on **Cloud Run**                       |
| **Database**           | **Cloud SQL (MySQL)** to persist product and user data              |
| **Container Registry** | **Artifact Registry** stores Docker images                          |
| **CI/CD**              | Automated using **Google Cloud Build** and **Cloud Build Triggers** |
| **Secret Management**  | **Cloud Secret Manager** securely manages database credentials      |

---

## 🚀 Deployment Guide

Follow these steps to deploy this application to your Google Cloud project.

### **Phase 1: Initial Setup**

1. **Set up your Google Cloud Project**

```bash
gcloud config set project total-biplane-470512-s5
gcloud services enable \
    cloudbuild.googleapis.com \
    run.googleapis.com \
    artifactregistry.googleapis.com \
    secretmanager.googleapis.com \
    sqladmin.googleapis.com
```

2. **Create an Artifact Registry Repository**

```bash
gcloud artifacts repositories create my-ecommerce-images \
    --repository-format=docker \
    --location=us-central1 \
    --description="Docker repository for ecommerce app images"
```

---

### **Phase 2: Database Setup**

1. **Set up Cloud SQL MySQL Database**

```bash
gcloud sql databases create ecommerce_db --instance=mysql-db
```

2. **Create Secrets for Database Credentials**

```bash
gcloud secrets create db-user --data-file=- <<< "root"
gcloud secrets create db-password --data-file=- <<< "online-store"
```

---

### **Phase 3: IAM Permissions (Critical)**

Grant permissions for Cloud Build and Cloud Run to access secrets and deploy resources:

```bash
# Grant Cloud Build permissions
gcloud projects add-iam-policy-binding total-biplane-470512-s5 \
    --member=serviceAccount:860845310384@cloudbuild.gserviceaccount.com \
    --role=roles/secretmanager.secretAccessor

# Grant Cloud Run service account access to secrets
gcloud secrets add-iam-policy-binding db-user \
    --project=total-biplane-470512-s5 \
    --member="serviceAccount:860845310384-compute@developer.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding db-password \
    --project=total-biplane-470512-s5 \
    --member="serviceAccount:860845310384-compute@developer.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"
```

**Illustration: Service Account & Secret Access**
![Service Account Setup](image/02.png)

---

### **Phase 4: Application Configuration**

Ensure your repository contains:

* `cloudbuild.yaml` – pipeline definition
* `backend/Dockerfile` – backend Dockerfile
* `frontend/my-ecommerce-store/Dockerfile` – frontend Dockerfile

---

### **Phase 5: Automated CI/CD Setup**

Set up a Cloud Build Trigger to automatically build and deploy on every `git push`:

1. Navigate to **Cloud Build → Triggers** in the GCP Console.
2. Click **Connect Repository** and link your Git repo.
3. Click **Create Trigger**, give it a name, and configure it to run on every push to your `main` branch.
4. Point the trigger to your `cloudbuild.yaml`.

**Illustration: Running Trigger in GCP**
![Cloud Build Trigger](image/01.png)

---

### **Phase 6: Verification**

After deployment, verify your services:

1. **Get Service URLs**

```bash
gcloud run services describe backend-service --region=us-central1 --format="value(status.url)"
gcloud run services describe frontend-service --region=us-central1 --format="value(status.url)"
```

2. **Test the Backend API**

```bash
curl <YOUR_BACKEND_URL>/health
```

---

## 🛠 Troubleshooting

* **View Build Logs:**

```bash
gcloud builds log BUILD_ID --project=total-biplane-470512-s5
```

* **Check Service Status:**

```bash
gcloud run services list --region=us-central1
```

* **View Application Logs:**

```bash
gcloud run logs read backend-service --region=us-central1
```

---

## 📑 Post-Deployment Notes

* **Do not re-run `gcloud builds submit`** unless code changes were made.
* **Verify and monitor** services via Cloud Run URLs, logs, and metrics.
* **Set default project** to avoid the “project not properly specified” message:

```bash
gcloud config set project total-biplane-470512-s5
```

* The warning about ADC (Application Default Credentials) vs core/project can be ignored; it does not block deployments.

---
## 📄 Additional Documentation

You can download or view the detailed guides here:

* [Deployment Guide PDF](https://docs.google.com/document/d/19H6Mm6Y8sQlD1vEMoxK2vALDXO_BzQ5a/edit?usp=sharing&ouid=112629323062194421643&rtpof=true&sd=true)
* [Architecture Overview PDF](https://docs.google.com/document/d/1uSF6bWNlYwMEVPqMN-vFRyXXsTW8Mt2KjQdAwRdnENQ/edit?usp=sharing)

---

## ⚖ License

This project is licensed under the **MIT License**.<br><br>

---

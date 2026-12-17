# Illustrative Bug Reports — DocuTrail (fictional)

> **ILLUSTRATIVE EXAMPLES.** These defects are written against the fictional DocuTrail app to show reporting style and reasoning. They are **not** real production findings. They model defect *patterns* I have dealt with, rebuilt with synthetic data. Environment values are placeholders.

Standard environment for all reports: **Staging · Build [x.y.z] · Windows laptop · Google Chrome (latest)**

---

## BUG-001 — Credits purchase takes payment while the service is disabled for the tenant | شراء الرصيد يخصم الدفعة بينما الخدمة موقوفة للجهة

| Field | Value |
|---|---|
| Severity | **Critical**: money is taken and nothing is delivered |
| Priority | **Highest**: affects every tenant whose service is disabled; financial and trust impact |
| Reproducibility | Always |
| Linked | REQ-12 · TC-021 |

**Description:** When a service is disabled for a tenant, the Buy credits flow still reaches the payment step and charges the tenant. Credits are not added, and enabling the service afterwards does not add them either.

**Preconditions:** Platform Admin has disabled "Data Extraction" for tenant *Bluebay Trading*. A Tenant Admin of Bluebay is logged in. The payment sandbox test card is available.

**Steps to Reproduce**
1. Billing > Buy credits.
2. Select a "Data Extraction" credits package.
3. Click Continue to payment and pay with the sandbox test card.
4. Open Billing > Credit balance.

**Expected Result:** The purchase is refused before the payment step with a message that the service is disabled. No payment is recorded.

**Actual Result:** The payment succeeds and the result page says payment was received. The credit balance is unchanged.

**Business Impact:** Customers pay for a service they cannot use and have to raise refund requests. This creates direct financial liability and support load.

**Evidence Reference:** [screen recording of steps 1–4] · [payment record from Billing history]

---

## BUG-002 — Supplementary page stays in the first batch after auto-split and can be linked to another batch's record | الصفحة الإضافية تبقى في الدفعة الأولى بعد التقسيم

| Field | Value |
|---|---|
| Severity | **Major**: a record can be sent with a page from the wrong batch; manual review is a workaround |
| Priority | High |
| Reproducibility | Always with an owner record that lands in batch 2 |
| Linked | REQ-06 · TC-013, TC-014 |

**Description:** After an auto-split, a supplementary page whose owner record moved to batch "- 2" is still shown for review in batch "- 1". The review list in batch "- 1" offers records from batch "- 2".

**Preconditions:** Auto-split is enabled. Upload contains 27 owner documents, and owner #27 has one supplementary page.

**Steps to Reproduce**
1. Records > Bulk upload > enable "Auto-create batches", base name *Spring Intake*.
2. Upload all 28 images and confirm the preview.
3. Open *Spring Intake - 1* > Review pages.
4. Open the "Link to record" list.

**Expected Result:** Batch "- 1" has no pending page for owner #27. The page appears linked to owner #27 inside "- 2", and review lists contain only records of the current batch.

**Actual Result:** Batch "- 1" shows the page as "Needs review". The "Link to record" list includes owner #27, who belongs to "- 2", and the link can be saved.

**Business Impact:** Documents can be attached to records in the wrong batch and submitted to the partner with incomplete data.

**Evidence Reference:** [screenshots of both batches' review panels]

---

## BUG-003 — Records table fails to load after splitting a batch while on the last page | فشل تحميل جدول السجلات بعد التقسيم من الصفحة الأخيرة

| Field | Value |
|---|---|
| Severity | **Minor**: a page refresh or navigating to page 1 recovers |
| Priority | Medium |
| Reproducibility | Always |
| Linked | REQ-07 · TC-015 |

**Description:** Splitting a batch while viewing a page that will no longer exist after the split shows "Failed to load table data". The page appears to request a page number that no longer exists.

**Preconditions:** Batch with 52 records, which makes 3 pages of 25.

**Steps to Reproduce**
1. Open the batch and go to page 3.
2. Click "Split batch" and confirm.

**Expected Result:** The table loads the last valid page of the current batch.

**Actual Result:** The table area shows "Failed to load table data" and stays empty until the user goes to page 1.

**Business Impact:** Users believe the split lost their records and may repeat the action.

**Evidence Reference:** [screenshot of error state]

---

## BUG-004 — Deleting a batch returns records already removed at the partner to the records list without a batch | حذف الدفعة يعيد سجلات محذوفة عند الشريك بدون دفعة

| Field | Value |
|---|---|
| Severity | **Major**: leaves orphan records; manual delete is a workaround |
| Priority | High |
| Reproducibility | Always when one record was removed at the partner first |
| Linked | REQ-09 · TC-018 |

**Description:** When a batch is deleted, DocuTrail deletes each record at the partner. For a record the partner already removed, the partner replies "Record not found". DocuTrail treats this reply as a failure and moves the record back to the records list without a batch.

**Preconditions:** A submitted batch with 3 records. Record R-3 has been removed in the partner sandbox. *(Requires extra access: partner sandbox.)*

**Steps to Reproduce**
1. Remove R-3 in the partner sandbox.
2. In DocuTrail: Batches > open the batch > Delete batch > confirm.
3. Open Records.

**Expected Result:** The batch and all 3 records are deleted. "Record not found" from the partner counts as already deleted.

**Actual Result:** The batch is deleted, but R-3 appears in Records with no batch and a "Delete failed" label.

**Business Impact:** Orphan records pile up and can be added to a new batch by mistake.

**Evidence Reference:** [screenshot of records list] · [time of deletion]

---

## BUG-005 — Re-submitting a batch after deletion at the partner fails on the first attempt | أول محاولة لإعادة الإرسال تفشل بعد حذف الدفعة عند الشريك

| Field | Value |
|---|---|
| Severity | **Major**: the main flow fails, but a second attempt succeeds |
| Priority | High: users learn to "submit twice" |
| Reproducibility | Always |
| Linked | REQ-10 · TC-019 |

**Description:** After a batch is deleted at the partner, the first re-submit from DocuTrail fails. The batch page still shows the old partner reference, so the old reference appears to be reused. The second attempt creates a new reference and succeeds.

**Preconditions:** Submitted batch *Autumn Intake - 1*. The batch has been deleted in the partner sandbox. *(Requires extra access.)*

**Steps to Reproduce**
1. Delete the batch in the partner sandbox.
2. In DocuTrail, open the batch > Submit to Partner.
3. Click Submit to Partner again.

**Expected Result:** The first attempt succeeds with a new partner reference.

**Actual Result:** The first attempt shows "Submission failed" and the old reference is still displayed. The second attempt succeeds with a new reference. No duplicate batch appears at the partner.

**Business Impact:** Every re-submission needs a manual retry. Users lose trust in the submit status.

**Evidence Reference:** [screenshots after attempt 1 and attempt 2 showing references]

---

## BUG-006 — Middle-name particle "BIN" is moved into the last name | نقل "BIN" من الاسم الأوسط إلى اسم العائلة

| Field | Value |
|---|---|
| Severity | **Major**: wrong identity data may be rejected by the partner; manual edit is a workaround |
| Priority | High |
| Reproducibility | Always for names with bin / binti / bte |
| Linked | REQ-14 · TC-025 |

**Description:** For names containing a patronymic particle, extraction puts the particle and the father's name into Last name.

**Preconditions:** Synthetic document with the name AHMAD BIN YUSOF RAHMAN.

**Steps to Reproduce**
1. Records > Upload the document.
2. Open the extracted record.

**Expected Result:** First "AHMAD", Middle "BIN YUSOF", Last "RAHMAN".

**Actual Result:** First "AHMAD", Middle empty, Last "BIN YUSOF RAHMAN".

**Business Impact:** Records need manual correction before submission. Missed corrections cause partner rejections.

**Evidence Reference:** [screenshot of extracted fields next to the synthetic document]

---

### Severity and priority guide used

| Severity | Meaning |
|---|---|
| Critical | Data or money loss, or blocks the main flow / partner submission with no workaround |
| Major | Broken function with a workaround |
| Minor | Limited impact, easy recovery |
| Trivial | Cosmetic |

Priority is set separately, by urgency and the number of customers affected.
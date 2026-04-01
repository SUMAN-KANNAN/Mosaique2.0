from django.db import models


class Enquiry(models.Model):
    class Status(models.TextChoices):
        NEW = 'NEW', 'New'
        READ = 'READ', 'Read'
        REPLIED = 'REPLIED', 'Replied'

    class Subject(models.TextChoices):
        COURSE = 'COURSE', 'Course Enquiry'
        JOB = 'JOB', 'Job Placement'
        SSW = 'SSW', 'SSW Visa'
        GENERAL = 'GENERAL', 'General'

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    subject = models.CharField(max_length=20, choices=Subject.choices, default=Subject.GENERAL)
    message = models.TextField()
    utm_source = models.CharField(max_length=100, blank=True)
    utm_medium = models.CharField(max_length=100, blank=True)
    utm_campaign = models.CharField(max_length=100, blank=True)
    referrer = models.URLField(blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Enquiries'

    def __str__(self):
        return f'{self.name} — {self.subject} ({self.created_at.date()})'


class Enrollment(models.Model):
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        CONFIRMED = 'CONFIRMED', 'Confirmed'
        REJECTED = 'REJECTED', 'Rejected'
        WAITLISTED = 'WAITLISTED', 'Waitlisted'

    full_name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    date_of_birth = models.DateField(null=True, blank=True)
    course = models.ForeignKey(
        'cms.Course', on_delete=models.SET_NULL, null=True, related_name='enrollments'
    )
    preferred_batch = models.CharField(max_length=100, blank=True)
    qualification = models.CharField(max_length=200, blank=True)
    message = models.TextField(blank=True)
    utm_source = models.CharField(max_length=100, blank=True)
    utm_medium = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.PENDING)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.full_name} → {self.course} ({self.status})'


class JobApplication(models.Model):
    class Status(models.TextChoices):
        NEW = 'NEW', 'New'
        REVIEWING = 'REVIEWING', 'Reviewing'
        SHORTLISTED = 'SHORTLISTED', 'Shortlisted'
        REJECTED = 'REJECTED', 'Rejected'
        HIRED = 'HIRED', 'Hired'

    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    job = models.ForeignKey(
        'cms.JobListing', on_delete=models.SET_NULL, null=True, related_name='applications'
    )
    resume_key = models.CharField(max_length=500)  # S3 key — never public
    cover_letter = models.TextField(blank=True)
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} → {self.job} ({self.status})'


class PartnerSubmission(models.Model):
    class PartnerType(models.TextChoices):
        INVESTOR = 'INVESTOR', 'Investor'
        JAPAN_AGENCY = 'JAPAN_AGENCY', 'Japan Agency/Employer'
        UNIVERSITY = 'UNIVERSITY', 'University/College'
        CORPORATE = 'CORPORATE', 'Corporate Tie-Up'

    class Status(models.TextChoices):
        NEW = 'NEW', 'New'
        IN_REVIEW = 'IN_REVIEW', 'In Review'
        CONTACTED = 'CONTACTED', 'Contacted'
        CLOSED = 'CLOSED', 'Closed'

    name = models.CharField(max_length=150)
    organisation = models.CharField(max_length=255)
    country = models.CharField(max_length=100)
    email = models.EmailField()
    partner_type = models.CharField(max_length=20, choices=PartnerType.choices)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.NEW)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} — {self.organisation} ({self.partner_type})'

from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('cms', '0003_add_site_settings'),
    ]

    operations = [
        migrations.AlterField(
            model_name='sitesettings',
            name='group',
            field=models.CharField(
                choices=[
                    ('general',    'General'),
                    ('email',      'Email / SMTP'),
                    ('analytics',  'Analytics & SEO'),
                    ('storage',    'AWS S3 Storage'),
                    ('automation', 'Automation / n8n'),
                    ('security',   'Security'),
                    ('social',     'Social Media'),
                ],
                default='general',
                max_length=20,
            ),
        ),
    ]

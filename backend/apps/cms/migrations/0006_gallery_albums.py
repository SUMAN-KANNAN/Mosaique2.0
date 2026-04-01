from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):

    dependencies = [
        ('cms', '0005_sitesettings_ai_permissions_groups'),
    ]

    operations = [
        migrations.CreateModel(
            name='GalleryAlbum',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('title', models.CharField(max_length=255)),
                ('description', models.TextField(blank=True)),
                ('cover_key', models.CharField(blank=True, max_length=500)),
                ('category', models.CharField(
                    choices=[
                        ('CAMPUS', 'Campus'), ('TRAINING', 'Training'),
                        ('JAPAN', 'Japan'), ('EVENTS', 'Events'), ('TEAM', 'Team'),
                    ],
                    default='EVENTS',
                    max_length=20,
                )),
                ('is_published', models.BooleanField(default=True)),
                ('order', models.PositiveIntegerField(default=0)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
            options={
                'ordering': ['order', '-created_at'],
            },
        ),
        migrations.AddField(
            model_name='galleryimage',
            name='album',
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name='images',
                to='cms.galleryalbum',
            ),
        ),
        migrations.RemoveField(
            model_name='galleryimage',
            name='category',
        ),
        migrations.AlterModelOptions(
            name='galleryimage',
            options={'ordering': ['order', 'created_at']},
        ),
    ]

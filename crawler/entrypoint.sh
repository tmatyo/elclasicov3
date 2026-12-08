#!/bin/bash
printf -v date '%(%Y-%m-%d %H:%M:%S)T\n' -1
echo "Setting up elclasico crawler at $date..."
echo "Cron job scheduled to run every day at 2:34"
echo "If logs are not below this line, check: /var/log/crawler.log"
echo ""

# Start cron daemon in foreground
exec cron -f

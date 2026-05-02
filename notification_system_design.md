# Notification System Design

## Overview

The notification system exposes backend APIs that can fetch, process, and return notification data to clients. Important backend events are logged through the shared logging middleware.

## Components

- `logging_middleware`: reusable Express backend with request logging and test routes.
- `vehicle_maintenence_scheduler`: placeholder folder for the backend scheduler question.
- `notification_app_be`: placeholder folder for backend notification APIs.

## Logging

Every incoming request is logged with:

- stack: `backend`
- level: `info`
- package: `middleware`
- message: `<METHOD> <URL> called`

Route-level success and failure events are also logged with meaningful messages.

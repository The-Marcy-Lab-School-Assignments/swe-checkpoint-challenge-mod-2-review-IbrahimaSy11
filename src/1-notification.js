// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below
class Notification {
    constructor(recipient, message) {
        this.recipient = recipient;
        this.message = message;
        this.timestamp = new Date();
    }

    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`;
    }

    getFormattedTimestamp() {
        const month = String(this.timestamp.getUTCMonth() + 1).padStart(2, "0");
        const day = String(this.timestamp.getUTCDate()).padStart(2, "0");
        const year = this.timestamp.getUTCFullYear();

        return `${month}/${day}/${year}`;
    }
}

class EmailNotification extends Notification {
    constructor(recipient, message, subject) {
        super(recipient, message);
        this.subject = subject;
    }

    send() {
        return `Sending email to ${this.recipient} with subject '${this.subject}': ${this.message}`;
    }
}

class PushNotification extends Notification {
    constructor(recipient, message, appName, badge) {
        super(recipient, message);
        this.appName = appName;
        this.badge = badge;
    }

    send() {
        const app = this.appName;
        const recipient = this.recipient;
        const message = this.message;
        const badge = this.badge;

        return `Sending push from ${app} to ${recipient}: ${message} (Badge: ${badge})`;
    }
}

const test = () => {
}

module.exports = { Notification, EmailNotification, PushNotification };

import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-6">
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Upward Motion. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

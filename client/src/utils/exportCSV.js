
export const exportApplicationsToCSV = (applications) => {
  if (!applications || applications.length === 0) {
    alert("No applications available to export.");
    return;
  }

  const headers = [
    "Company",
    "Role",
    "Location",
    "Package (LPA)",
    "Status",
    "Applied Date",
    "Job Link",
    "Notes"
  ];

  const rows = applications.map((app) => [
    app.company,
    app.role,
    app.location,
    app.package,
    app.status,
    app.appliedDate
      ? new Date(app.appliedDate).toLocaleDateString()
      : "",
    app.jobLink,
    app.notes
  ]);

  const escapeCSV = (value) => {
    const safeValue = String(value ?? "").replace(/"/g, '""');
    return `"${safeValue}"`;
  };

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(","))
  ].join("\n");

  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "TrackHire_Applications.csv";
  link.click();

  URL.revokeObjectURL(url);
};

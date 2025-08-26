export const buildQuery = (query) => {
  let filter = {};
  let sort = {};
  let projection = null;

  // Text search
  if (query.q) {
    filter.$text = { $search: query.q };
  }

  // Industry filter (comma separated)
  if (query.industry) {
    filter.industry = { $in: query.industry.split(",") };
  }

  // Boolean
  if (query.isHiring) {
    filter.isHiring = query.isHiring === "true";
  }

  // Country, city
  if (query.country) filter["location.country"] = query.country;
  if (query.city) filter["location.city"] = query.city;

  // Ranges
  ["size", "foundedYear", "revenue"].forEach((field) => {
    const gte = query[`${field}_gte`];
    const lte = query[`${field}_lte`];
    if (gte || lte) {
      filter[field] = {};
      if (gte) filter[field].$gte = Number(gte);
      if (lte) filter[field].$lte = Number(lte);
    }
  });

  // Tags
  if (query.tags) {
    filter.tags = { $in: query.tags.split(",") };
  }

  // Sorting
  if (query.sort) {
    query.sort.split(",").forEach((s) => {
      if (s.startsWith("-")) sort[s.substring(1)] = -1;
      else sort[s] = 1;
    });
  } else {
    sort = { createdAt: -1 };
  }

  // Projection
  if (query.fields) {
    projection = query.fields.split(",").join(" ");
  }

  // Pagination
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  return { filter, sort, projection, skip, limit, page };
};

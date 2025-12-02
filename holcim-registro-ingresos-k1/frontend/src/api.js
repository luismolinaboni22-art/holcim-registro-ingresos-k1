const API = process.env.REACT_APP_API || "http://localhost:5000";

const headers = (token) => token ? { "Content-Type":"application/json", "Authorization": "Bearer "+token } : { "Content-Type":"application/json" };

export default {
  login: (data) => fetch(API + "/auth/login", {method:"POST", headers:headers(), body: JSON.stringify(data)}).then(r=>r.json()),
  addVisitor: (data, token) => fetch(API + "/visitors/add", {method:"POST", headers:headers(token), body: JSON.stringify(data)}).then(r=>r.json()),
  activeCount: () => fetch(API + "/visitors/active_count").then(r=>r.json()),
  listVisitors: () => fetch(API + "/visitors/list").then(r=>r.json()),
  checkout: (id, hora) => fetch(API + "/visitors/checkout/"+id, {method:"POST", headers:headers(), body: JSON.stringify({hora})}).then(r=>r.json()),
  searchReports: (params) => {
    const qs = new URLSearchParams(params);
    return fetch(API + "/reports/search?"+qs.toString()).then(r=>r.json());
  },
  createUser: (data) => fetch(API + "/users/create", {method:"POST", headers:headers(), body: JSON.stringify(data)}).then(r=>r.json()),
  listUsers: () => fetch(API + "/users/list").then(r=>r.json()),
};

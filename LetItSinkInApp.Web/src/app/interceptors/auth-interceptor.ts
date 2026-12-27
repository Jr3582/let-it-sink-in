import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if(token !== null) {
    const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` }});
    return next(authReq);
  }
  
  return next(req);
};

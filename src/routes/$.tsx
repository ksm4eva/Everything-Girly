import { createFileRoute, redirect, notFound } from '@tanstack/react-router';
export const Route = createFileRoute('/$')({ beforeLoad: ({params, location}) => {
 const legacy: Record<string,string> = {'index.html':'/','categories.html':'/categories','shop.html':'/shop','offers.html':'/offers','track.html':'/track','newsletter.html':'/newsletter'};
 const target = legacy[params._splat ?? ''];
 if(target) throw redirect({href:target + location.searchStr, statusCode:301});
 throw notFound();
}});

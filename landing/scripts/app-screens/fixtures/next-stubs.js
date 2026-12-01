// Sostituti minimi dei moduli Next/Supabase lato server, sufficienti a
// renderizzare le pagine nel browser con dati dimostrativi.
const unavailable = () => {
  throw new Error("Accesso ai dati reali non disponibile nelle schermate demo");
};

export const usePathname = () => window.__path ?? "/today";
export const useRouter = () => ({
  push() {},
  replace() {},
  refresh() {},
  back() {},
  forward() {},
  prefetch() {},
});
export const useSearchParams = () => new URLSearchParams();
export const useParams = () => ({});
export function redirect(path) {
  throw new Error(`Redirect inatteso verso ${path}`);
}
export function notFound() {
  throw new Error("Pagina non trovata nelle fixture");
}

export const revalidatePath = () => {};
export const revalidateTag = () => {};
export const unstable_cache = (fn) => fn;

export const cookies = async () => ({
  get: () => undefined,
  getAll: () => [],
  has: () => false,
  set() {},
});
export const headers = async () => new Headers();

export const createClient = unavailable;
export const createAdminClient = unavailable;

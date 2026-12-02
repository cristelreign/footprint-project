import { useSearchParams } from "react-router";
import { PageStub } from "../components/PageStub";
import { SearchForm } from "../components/SearchForm";

// Pages that later build steps fill in. Each says plainly what is coming and when.

export function Catalog() {
  return (
    <PageStub
      title="Catalog"
      step={3}
      what="Every shoe, with search, filters, sort and how many stores have your size."
    />
  );
}

export function Search() {
  const [params] = useSearchParams();
  const query = params.get("q")?.trim() ?? "";

  return (
    <PageStub
      title={query ? `Search: ${query}` : "Search"}
      step={3}
      what="Matching shoes by name, model line or style code, narrowed to your size."
    >
      <SearchForm id="page-search" variant="large" autoFocus={!query} />
    </PageStub>
  );
}

export function Issues() {
  return (
    <PageStub
      title="Issues"
      step={6}
      what="Numbered editorial collections, laid out like magazine spreads."
    />
  );
}

export function Stores() {
  return (
    <PageStub
      title="Stores"
      step={5}
      what="The verified Nike stores in Region III, a map of all 7 provinces, hours, directions and call-to-confirm."
    />
  );
}

export function Admin() {
  return (
    <PageStub
      title="Admin"
      step={7}
      what="Sign-in for the site administrator, then products, stores and the inventory grid."
    >
      <meta name="robots" content="noindex" />
    </PageStub>
  );
}

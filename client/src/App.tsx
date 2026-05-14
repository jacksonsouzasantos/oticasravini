import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import CollectionDetail from "./pages/CollectionDetail";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/colecao/feminino"}>
        {() => <CollectionDetail category="feminino" />}
      </Route>
      <Route path={"/colecao/masculino"}>
        {() => <CollectionDetail category="masculino" />}
      </Route>
      <Route path={"/colecao/infantil"}>
        {() => <CollectionDetail category="infantil" />}
      </Route>
      <Route path={"/colecao/solar"}>
        {() => <CollectionDetail category="solar" />}
      </Route>
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;

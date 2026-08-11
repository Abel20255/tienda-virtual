use axum::{
    response::Html,
    routing::get,
    Router,
};
use tower_http::services::ServeDir;

const LAYOUT_TEMPLATE: &str = include_str!("../templates/layout.html");
const NAV_TEMPLATE: &str = include_str!("../templates/nav.html");
const HOME_TEMPLATE: &str = include_str!("../templates/home.html");
const PROMOCION_TEMPLATE: &str = include_str!("../templates/promocion.html");
const CATALOGO_TEMPLATE: &str = include_str!("../templates/catalogo.html");
const ACCESORIOS_TEMPLATE: &str = include_str!("../templates/accesorios.html");
const DETALLE_TEMPLATE: &str = include_str!("../templates/detalle.html");

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/", get(home))
        .route("/promocion", get(promocion))
        .route("/catalogo", get(catalogo))
        .route("/accesorios", get(accesorios))
        .route("/detalle", get(detalle))
        .nest_service("/static", ServeDir::new("static"));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000")
        .await
        .expect("no se pudo abrir el puerto 3000");

    println!("Servidor disponible en http://127.0.0.1:3000");

    axum::serve(listener, app)
        .await
        .expect("falló el servidor");
}

async fn home() -> Html<String> {
    Html(render_page("Inicio", "home", HOME_TEMPLATE))
}

async fn promocion() -> Html<String> {
    Html(render_page("Promoción", "promocion", PROMOCION_TEMPLATE))
}

async fn catalogo() -> Html<String> {
    Html(render_page("Catálogo", "catalogo", CATALOGO_TEMPLATE))
}

async fn accesorios() -> Html<String> {
    Html(render_page("Accesorios", "accesorios", ACCESORIOS_TEMPLATE))
}

async fn detalle() -> Html<String> {
    Html(render_page("Detalle", "detalle", DETALLE_TEMPLATE))
}

fn render_page(title: &str, page: &str, content: &str) -> String {
    let nav = NAV_TEMPLATE
        .replace(
            "{{ promo_class }}",
            if page == "promocion" { "active" } else { "" },
        )
        .replace(
            "{{ catalog_class }}",
            if page == "catalogo" { "active" } else { "" },
        )
        .replace(
            "{{ accessories_class }}",
            if page == "accesorios" { "active" } else { "" },
        );

    LAYOUT_TEMPLATE
        .replace("{{ title }}", title)
        .replace("{{ page }}", page)
        .replace("{{ nav }}", &nav)
        .replace("{{ content }}", content)
}

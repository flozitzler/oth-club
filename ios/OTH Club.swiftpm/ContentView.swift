import SwiftUI
import WebKit

let startURL = URL(string: "https://flozitzler.github.io/oth-club/")!
let appHost = "flozitzler.github.io"
let appBackground = Color(red: 2 / 255, green: 6 / 255, blue: 23 / 255) // #020617

struct ContentView: View {
    @State private var failed = false
    @State private var reloadToken = 0

    var body: some View {
        ZStack {
            appBackground.ignoresSafeArea()
            WebView(failed: $failed, reloadToken: reloadToken)
            if failed {
                VStack(spacing: 12) {
                    Image(systemName: "wifi.slash").font(.system(size: 40))
                    Text("Keine Internetverbindung").font(.headline)
                    Text("OTH Club konnte nicht geladen werden.")
                        .font(.subheadline).foregroundStyle(.secondary)
                    Button("Erneut versuchen") {
                        failed = false
                        reloadToken += 1
                    }
                    .buttonStyle(.borderedProminent)
                    .padding(.top, 8)
                }
                .padding()
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(appBackground)
            }
        }
    }
}

struct WebView: UIViewRepresentable {
    @Binding var failed: Bool
    var reloadToken: Int

    func makeCoordinator() -> Coordinator { Coordinator(self) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.websiteDataStore = .default() // keeps progress (localStorage) between launches

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.allowsBackForwardNavigationGestures = true
        webView.isOpaque = false
        webView.backgroundColor = UIColor(red: 2 / 255, green: 6 / 255, blue: 23 / 255, alpha: 1)
        webView.scrollView.backgroundColor = webView.backgroundColor

        let refresh = UIRefreshControl()
        refresh.addTarget(context.coordinator, action: #selector(Coordinator.pullToRefresh(_:)), for: .valueChanged)
        webView.scrollView.refreshControl = refresh

        context.coordinator.lastReloadToken = reloadToken
        webView.load(URLRequest(url: startURL))
        return webView
    }

    func updateUIView(_ webView: WKWebView, context: Context) {
        if context.coordinator.lastReloadToken != reloadToken {
            context.coordinator.lastReloadToken = reloadToken
            webView.load(URLRequest(url: startURL))
        }
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
        var parent: WebView
        var lastReloadToken = 0

        init(_ parent: WebView) { self.parent = parent }

        @objc func pullToRefresh(_ sender: UIRefreshControl) {
            (sender.superview?.superview as? WKWebView)?.reload()
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { sender.endRefreshing() }
        }

        // Links to other sites open in Safari; the app itself stays in the app.
        func webView(_ webView: WKWebView,
                     decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = action.request.url else { return decisionHandler(.allow) }
            let scheme = url.scheme?.lowercased() ?? ""
            if scheme == "about" || scheme == "blob" || scheme == "data" {
                return decisionHandler(.allow)
            }
            if (scheme == "http" || scheme == "https"), url.host == appHost {
                return decisionHandler(.allow)
            }
            if action.targetFrame?.isMainFrame == false, scheme == "https" {
                return decisionHandler(.allow) // embedded frames
            }
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
        }

        // target="_blank" links
        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for action: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = action.request.url {
                if url.host == appHost { webView.load(action.request) } else { UIApplication.shared.open(url) }
            }
            return nil
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            parent.failed = false
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            if (error as NSError).code != NSURLErrorCancelled { parent.failed = true }
        }

        // JavaScript alert / confirm / prompt
        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
            present(alert(message, actions: [UIAlertAction(title: "OK", style: .default) { _ in completionHandler() }]), from: webView)
        }

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
            present(alert(message, actions: [
                UIAlertAction(title: "Abbrechen", style: .cancel) { _ in completionHandler(false) },
                UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) },
            ]), from: webView)
        }

        func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String,
                     defaultText: String?, initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping (String?) -> Void) {
            let a = UIAlertController(title: nil, message: prompt, preferredStyle: .alert)
            a.addTextField { $0.text = defaultText }
            a.addAction(UIAlertAction(title: "Abbrechen", style: .cancel) { _ in completionHandler(nil) })
            a.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(a.textFields?.first?.text) })
            present(a, from: webView)
        }

        private func alert(_ message: String, actions: [UIAlertAction]) -> UIAlertController {
            let a = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            actions.forEach(a.addAction)
            return a
        }

        private func present(_ vc: UIViewController, from view: UIView) {
            var top = view.window?.rootViewController
            while let next = top?.presentedViewController { top = next }
            top?.present(vc, animated: true)
        }
    }
}

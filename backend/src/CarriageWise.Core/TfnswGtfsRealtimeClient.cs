using System.Net.Http.Headers;

namespace CarriageWise.Core;

public sealed class TfnswGtfsRealtimeClient(HttpClient httpClient, Uri feedUri, string apiKey)
{
    public async Task<byte[]> GetFeedAsync(CancellationToken cancellationToken = default)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, feedUri);
        request.Headers.Authorization = new AuthenticationHeaderValue("apikey", apiKey);

        using var response = await httpClient.SendAsync(
            request,
            HttpCompletionOption.ResponseHeadersRead,
            cancellationToken);
        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsByteArrayAsync(cancellationToken);
    }
}

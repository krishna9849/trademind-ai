import axios from "axios";

class NtfyService {
  private readonly topic =
    process.env.NTFY_TOPIC!;

  async send(
    title: string,
    message: string
  ) {
    try {
      await axios.post(
        `https://ntfy.sh/${this.topic}`,
        message,
        {
          headers: {
            Title: title,
            Priority: "5",
            Tags: "chart_with_upwards_trend,money",
          },
        }
      );

      console.log(
        "✅ ntfy notification sent"
      );
    } catch (error) {
      console.error(
        "❌ ntfy notification failed",
        error
      );
    }
  }
}

export const ntfyService =
  new NtfyService();
using Microsoft.AspNetCore.Mvc;
using LetItSinkInApp.Models;

[ApiController]
[Route("api/[controller]")]
public class PostsController : ControllerBase
{
    // Fake DB for now
    private static readonly List<Post> _posts = new();
    private static int _nextId = 1;

    [HttpGet]
    public ActionResult<List<Post>> GetAll([FromQuery] string? author) {
        if(string.IsNullOrWhiteSpace(author)) return Ok(_posts);
        var res = _posts.Where(post => string.Equals(post.AuthorName, author, StringComparison.OrdinalIgnoreCase)).ToList();
        return Ok(res);
    }

    [HttpGet("{id}")]
    public ActionResult<Post> GetById(int id) {
        var res = _posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        return Ok(res);
    }

    [HttpPost]
    public ActionResult<Post> PostQuote(Post post) {
        if(string.IsNullOrWhiteSpace(post.Content)) return BadRequest("Post doesn't have content.");
        if(string.IsNullOrWhiteSpace(post.AuthorName)) return BadRequest("Post is missing author.");
        post.Id = _nextId;
        _nextId++;
        post.CreatedAt = DateTimeOffset.UtcNow;
        _posts.Add(post);
        return CreatedAtAction(nameof(GetById), new { id = post.Id}, post);
    }

    [HttpPost("{id}/like")]
    public ActionResult<Post> PostLike(int id) {
        var res = _posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        res.Likes += 1;
        return Ok(res);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateQuote(int id, Post updated) {
        if(string.IsNullOrWhiteSpace(updated.Content)) return BadRequest("Post doesn't have content.");
        if(string.IsNullOrWhiteSpace(updated.AuthorName)) return BadRequest("Post is missing author.");
        var res = _posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        res.Content = updated.Content;
        res.AuthorName = updated.AuthorName;
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteQuote(int id) {
        var res = _posts.FirstOrDefault(post => post.Id == id);
        if(res == null) return NotFound();
        _posts.Remove(res);
        return NoContent();
    }

}
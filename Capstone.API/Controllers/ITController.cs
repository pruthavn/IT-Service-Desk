using Capstone.DAL.Models;
using Capstone.DAL.Repository;
using Microsoft.AspNetCore.Mvc;

namespace Capstone.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ITController : ControllerBase
    {
        private readonly IRepository _repository;
        public ITController(IRepository repository)
        {
            _repository = repository;
        }

        [HttpGet("Authenticate")]
        public IActionResult Authenticate(string userName, string password)
        {
           
            User user = new User
            {
                UserName = userName,
                Password = password
            };

            bool isAuthenticated = _repository.Authenticate(user);

            if (!isAuthenticated)
            {
                return NotFound("Invalid username or password");
            }

            User authenticatedUser = _repository.GetUser(userName);

            return Ok(authenticatedUser);

        }

        [HttpGet("GetAllRequest")]
        public IActionResult GetAllRequest()
        {
            var requests = _repository.ViewRequests();

            if (requests == null || requests.Count == 0)
            {
                return NotFound("No service requests found");
            }

            return Ok(requests);
        }

        [HttpGet("GetRequestByuserName")]
        public IActionResult GetRequestByUN(string userName)
        {
            var requests = _repository.ViewRequests(userName);

            if (requests == null || requests.Count == 0)
            {
                return NotFound("No service requests found for this user");
            }

            return Ok(requests);
        }

        [HttpPost("CreateNewSerRequest")]
        public IActionResult Post(ServiceRequest newRequest)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            int requestId = _repository.RaiseRequest(newRequest);

            if (requestId <= 0)
            {
                return BadRequest("Unable to create service request");
            }
            return CreatedAtAction(
                nameof(GetRequestById),
                new { reqId = requestId },
                newRequest
                );
        }

        [HttpPut("UpdateRequest")]
        public IActionResult UpdateRequest(ServiceRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var existingRequest = _repository.GetRequestById(request.RequestId);

            if (existingRequest == null)
            {
                return NotFound("Service request not found.");
            }

            bool result = _repository.UpdateRequest(request);

            if (!result)
            {
                return BadRequest("Unable to update service request");
            }

            var updatedRequest = _repository.GetRequestById(request.RequestId);

            return Ok(updatedRequest);
        }


        [HttpGet("GetRequestById")]
        public IActionResult GetRequestById(int reqId)
        {
            var request = _repository.GetRequestById(reqId);

            if (request == null)
            {
                return NotFound("Service request not found");
            }
            return Ok(request);
        }

        [HttpGet("SearchRequests")]
        public IActionResult SearchRequests(string userName)
        {
            var requests = _repository.GetRequestBySP(userName);

            if (requests == null || requests.Count == 0)
            {
                return NotFound("No service requests found for this user.");
            }

            return Ok(requests);
        }

        [HttpPost("reopen")]
        public IActionResult ReOpenRequest(ReopenRequestModel request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            bool result = _repository.ReOpenRequest(
                new ServiceRequest
                {
                    RequestId = request.RequestId,
                    Justification = request.Justification
                }
                );
            if (!result)
            {
                return NotFound("Service request not found");
            }
            var updatedRequest = _repository.GetRequestById(request.RequestId);

            return Ok(updatedRequest);
        }

        [HttpGet("CloseRequest")]
        public IActionResult CloseRequest(int id)
        {
            var request = _repository.GetRequestById(id);

            if (request == null)
            {
                return NotFound("Service request not found");
            }
            bool result = _repository.CloseRequest(id);
            if (!result)
            {
                return BadRequest("Unable to close service request");
            }
            var updatedRequest = _repository.GetRequestById(id);

            return Ok(updatedRequest);
        }

        [HttpGet("Delete")]
        public IActionResult Delete(int id)
        {
            var request = _repository.GetRequestById(id);

            if (request == null)
            {
                return NotFound("Service request not found");
            }

            bool result = _repository.DeleteRequest(id);

            if (!result)
            {
                return BadRequest("Unable to delete service request");
            }

            return Ok("Service request deleted successfully");
        }

        [HttpGet("GetUser")]
        public IActionResult GetUser(string userName)
        {
            var user = _repository.GetUser(userName);
             if (user == null)
            {
                return NotFound("User not found");
            }

            return Ok(user);
        }
    }
}